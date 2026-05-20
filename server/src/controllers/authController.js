import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { validationResult } from 'express-validator';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';

import config from '../config/config.js';
import redisClient from '../services/redis.js';
import { sendOTP, verifyOTP } from '../services/twilio.js';
import { sendEmail } from '../services/nodemailer.js';
import User from '../models/User.js';
import ClinicOwner from '../models/ClinicOwner.js';
import AppError from '../utils/AppError.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Fetch JWT configuration keys with robust default boundaries
const accessSecret = process.env.JWT_ACCESS_SECRET || config.jwt.secret;
const refreshSecret = process.env.JWT_REFRESH_SECRET || config.jwt.secret;
const accessExpiry = process.env.JWT_ACCESS_EXPIRATION || '15m';
const refreshExpiry = process.env.JWT_REFRESH_EXPIRATION || '7d';
const clientUrl = process.env.FRONTEND_URL || config.clientUrl || 'http://localhost:5173';

/**
 * Common security helper to parse and retain last 5 unique device fingerprints
 */
const updateDeviceFingerprints = (currentFingerprints = [], headers = {}) => {
  const userAgent = headers['user-agent'] || 'unknown';
  const acceptLang = headers['accept-language'] || 'unknown';
  const fingerprint = crypto
    .createHash('md5')
    .update(`${userAgent}|${acceptLang}`)
    .digest('hex');

  const updated = [fingerprint, ...currentFingerprints.filter((f) => f !== fingerprint)];
  return updated.slice(0, 5); // Retain only the last 5 fingerprints
};

// ==========================================
// PATIENT AUTHENTICATION CONTROLLER FLOWS
// ==========================================

/**
 * Triggers Twilio OTP generation to patient's 10-digit mobile number
 */
export const sendOtp = async (req, res, next) => {
  try {
    // A. Perform validation checks
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        code: 'VALIDATION_ERROR',
        errors: errors.array().map((err) => ({ field: err.path, message: err.msg })),
      });
    }

    const { phone } = req.body;

    // B. Check Redis OTP generation rate limits
    const limitKey = `otpRateLimit:${phone}`;
    const otpRequests = await redisClient.get(limitKey);

    if (otpRequests && parseInt(otpRequests, 10) >= 3) {
      const ttl = await redisClient.ttl(limitKey);
      const remainingMinutes = Math.max(1, Math.ceil(ttl / 60));
      return res.status(429).json({
        success: false,
        code: 'TOO_MANY_OTP_REQUESTS',
        message: 'too many OTP requests, please try again later',
        remainingMinutes,
      });
    }

    // C. Fire SMS verification OTP through Twilio Service
    // In local sandbox environment, it handles fallback console prints safely
    await sendOTP(phone);

    // D. Increment rate limiter hits and bound TTL
    const hits = await redisClient.incr(limitKey);
    if (hits === 1) {
      await redisClient.expire(limitKey, 3600); // Bounded to 1 hour expiration
    }

    // E. Verify database statuses for active checks
    const existingUser = await User.findOne({ phone });
    if (existingUser && !existingUser.isActive) {
      return res.status(403).json({
        success: false,
        code: 'ACCOUNT_DEACTIVATED',
        message: 'account has been deactivated',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'OTP sent successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Verifies OTP code and spins access/refresh session tokens
 */
export const verifyOtp = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        code: 'VALIDATION_ERROR',
        errors: errors.array().map((err) => ({ field: err.path, message: err.msg })),
      });
    }

    const { phone, code, fcmToken } = req.body;

    // A. Perform Twilio Verify API validation checks
    const twilioCheck = await verifyOTP(phone, code);
    if (!twilioCheck.valid) {
      return res.status(400).json({
        success: false,
        code: 'INVALID_OTP',
        message: 'invalid or expired OTP',
      });
    }

    // B. Find or bootstrap patient document
    let user = await User.findOne({ phone });
    let isNewUser = false;

    if (!user) {
      isNewUser = true;
      user = new User({
        phone,
        name: 'Patient', // Required schema validation fallback placeholder
        isPhoneVerified: true,
        role: 'patient',
        tier: 'bronze',
        walletBalance: 0,
        clinicCashBalance: 0,
        lifetimeBookings: 0,
        isProfileComplete: false,
      });
    } else {
      isNewUser = !user.isProfileComplete;
    }

    // C. Setup UUID JTI access/refresh tokens
    const accessJti = uuidv4();
    const refreshJti = uuidv4();

    const accessToken = jwt.sign(
      { userId: user._id.toString(), role: 'patient', jti: accessJti },
      accessSecret,
      { expiresIn: accessExpiry }
    );

    const refreshToken = jwt.sign(
      { userId: user._id.toString(), jti: refreshJti },
      refreshSecret,
      { expiresIn: refreshExpiry }
    );

    // D. Encrypt refresh token inside user document using 10 salt rounds
    const refreshSalt = await bcrypt.genSalt(10);
    user.refreshTokenHash = await bcrypt.hash(refreshToken, refreshSalt);

    // E. Handle client browser fingerprints tracking logs
    user.deviceFingerprints = updateDeviceFingerprints(user.deviceFingerprints, req.headers);
    user.lastSeen = new Date();
    
    if (fcmToken) {
      user.fcmToken = fcmToken;
    }

    await user.save();

    // F. Attach HttpOnly secure sameSite cookies
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      sameSite: 'strict',
      secure: true,
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 Days
      path: '/api/auth',
    });

    // Remove secrets before return
    const userResponse = user.toObject();
    delete userResponse.refreshTokenHash;

    return res.status(200).json({
      success: true,
      accessToken,
      user: userResponse,
      isNewUser,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Hydrates basic user profile attributes
 */
export const completeProfile = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        code: 'VALIDATION_ERROR',
        errors: errors.array().map((err) => ({ field: err.path, message: err.msg })),
      });
    }

    const { name, email, dateOfBirth, gender } = req.body;
    const user = req.user;

    user.name = name;
    if (email !== undefined) user.email = email;
    if (dateOfBirth !== undefined) user.dateOfBirth = new Date(dateOfBirth);
    if (gender !== undefined) user.gender = gender;
    user.isProfileComplete = true;

    await user.save();

    return res.status(200).json({
      success: true,
      user: user.toObject(),
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// ROTATED SESSION TOKENS AND SIGNOUT CORE
// ==========================================

/**
 * Dynamic silent token rotation check and issue
 */
export const refreshToken = async (req, res, next) => {
  try {
    const incomingRefreshToken = req.cookies?.refreshToken;
    if (!incomingRefreshToken) {
      return res.status(401).json({
        success: false,
        code: 'NO_REFRESH_TOKEN',
        message: 'Refresh token cookie is missing.',
      });
    }

    let decoded;
    try {
      decoded = jwt.verify(incomingRefreshToken, refreshSecret);
    } catch (err) {
      return res.status(401).json({
        success: false,
        code: 'INVALID_REFRESH_TOKEN',
        message: 'Session has expired or was tampered.',
      });
    }

    // Identify user role scope
    let sessionUser = await User.findById(decoded.userId);
    let userRole = 'patient';

    if (!sessionUser) {
      sessionUser = await ClinicOwner.findById(decoded.userId);
      userRole = sessionUser ? sessionUser.role : null;
    }

    if (!sessionUser || !sessionUser.isActive) {
      return res.status(401).json({
        success: false,
        code: 'SESSION_TERMINATED',
        message: 'Account profile is invalid or has been disabled.',
      });
    }

    // Verify refresh token matching hash
    const isMatched = await bcrypt.compare(incomingRefreshToken, sessionUser.refreshTokenHash);
    if (!isMatched) {
      return res.status(401).json({
        success: false,
        code: 'STALE_SESSION',
        message: 'Session token signature mismatch.',
      });
    }

    // Generate rotated tokens with unique JTIs
    const nextAccessJti = uuidv4();
    const nextRefreshJti = uuidv4();

    const accessToken = jwt.sign(
      { userId: sessionUser._id.toString(), role: userRole, jti: nextAccessJti },
      accessSecret,
      { expiresIn: accessExpiry }
    );

    const nextRefreshToken = jwt.sign(
      { userId: sessionUser._id.toString(), jti: nextRefreshJti },
      refreshSecret,
      { expiresIn: refreshExpiry }
    );

    // Save hash of new rotated token
    const refreshSalt = await bcrypt.genSalt(10);
    sessionUser.refreshTokenHash = await bcrypt.hash(nextRefreshToken, refreshSalt);
    await sessionUser.save();

    // Re-issue cookie headers
    res.cookie('refreshToken', nextRefreshToken, {
      httpOnly: true,
      sameSite: 'strict',
      secure: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: '/api/auth',
    });

    return res.status(200).json({
      success: true,
      accessToken,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Revokes active tokens and clears httpOnly session cookie
 */
export const logout = async (req, res, next) => {
  try {
    const incomingRefreshToken = req.cookies?.refreshToken;
    
    // Revoke access token via blocklist
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      try {
        const decoded = jwt.verify(token, accessSecret);
        if (decoded.jti) {
          const remainingSeconds = Math.max(1, Math.ceil((decoded.exp * 1000 - Date.now()) / 1000));
          await redisClient.set(`blocklist:${decoded.jti}`, '1', 'EX', remainingSeconds);
        }
      } catch (err) {
        // Token might already be expired, skip
      }
    }

    // Clear user db refresh hashes
    if (incomingRefreshToken) {
      try {
        const decoded = jwt.verify(incomingRefreshToken, refreshSecret);
        let sessionUser = await User.findById(decoded.userId);
        if (!sessionUser) {
          sessionUser = await ClinicOwner.findById(decoded.userId);
        }
        if (sessionUser) {
          sessionUser.refreshTokenHash = undefined;
          await sessionUser.save();
        }
      } catch (err) {
        // Skip
      }
    }

    // Force browser cookies termination
    res.clearCookie('refreshToken', {
      httpOnly: true,
      sameSite: 'strict',
      secure: true,
      path: '/api/auth',
    });

    return res.status(200).json({
      success: true,
      message: 'Logged out successfully',
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// CLINIC OWNER AUTHENTICATION FLOWS
// ==========================================

/**
 * Registers a new clinic owner profile
 */
export const register = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        code: 'VALIDATION_ERROR',
        errors: errors.array().map((err) => ({ field: err.path, message: err.msg })),
      });
    }

    const { name, email, phone, password, clinicName, city, approvalDocuments } = req.body;

    const emailExists = await ClinicOwner.findOne({ email });
    if (emailExists) {
      return res.status(409).json({
        success: false,
        code: 'EMAIL_ALREADY_REGISTERED',
        message: 'email already registered',
      });
    }

    // Create and save owner document
    const owner = new ClinicOwner({
      name,
      email,
      phone,
      password, // Pre-save handles hashing automatically
      isApprovedByAdmin: false,
      approvalDocuments: approvalDocuments || [],
    });

    // Generate JWT email verification token and save secure hash
    const rawVerificationToken = owner.generateEmailToken();
    await owner.save();

    // Load verify email HTML template and send
    const templatePath = path.join(__dirname, '../emailTemplates/emailVerification.html');
    let htmlContent = await fs.readFile(templatePath, 'utf8');

    const verifyLink = `${clientUrl}/clinic/verify-email?token=${rawVerificationToken}`;
    
    htmlContent = htmlContent
      .replace(/{{ownerName}}/g, name)
      .replace(/{{verificationLink}}/g, verifyLink)
      .replace(/{{clinicName}}/g, clinicName);

    await sendEmail(email, 'Verify Your ClinicBook Account', htmlContent);

    return res.status(201).json({
      success: true,
      message: 'registration successful, please verify your email',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Verifies clinic owner email address with token matching checks
 */
export const verifyEmail = async (req, res, next) => {
  try {
    const { token } = req.params;

    let decoded;
    try {
      const emailSecret = process.env.JWT_EMAIL_SECRET || 'fallback_secure_jwt_email_secret_clinicbook';
      decoded = jwt.verify(token, emailSecret);
    } catch (err) {
      return res.status(400).send('<h3>Email verification token is invalid or expired.</h3>');
    }

    const hashedToken = crypto
      .createHash('sha256')
      .update(token)
      .digest('hex');

    const owner = await ClinicOwner.findOne({
      _id: decoded.id,
      emailVerificationToken: hashedToken,
      emailVerificationExpiry: { $gt: new Date() },
    });

    if (!owner) {
      return res.status(400).send('<h3>Email verification failed. The token is invalid or expired.</h3>');
    }

    owner.isEmailVerified = true;
    owner.emailVerificationToken = undefined;
    owner.emailVerificationExpiry = undefined;
    await owner.save();

    return res.redirect(`${clientUrl}/clinic/login?verified=true`);
  } catch (error) {
    next(error);
  }
};

/**
 * Authenticates clinic owner and issues dashboard session tokens
 */
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const owner = await ClinicOwner.findOne({ email }).select('+password +twoFactorSecret +refreshTokenHash');
    if (!owner) {
      return res.status(401).json({
        success: false,
        code: 'INVALID_CREDENTIALS',
        message: 'invalid credentials',
      });
    }

    // A. Check for brute-force lock limits
    if (owner.isAccountLocked()) {
      return res.status(423).json({
        success: false,
        code: 'ACCOUNT_LOCKED',
        message: 'account locked',
        lockUntil: owner.lockUntil,
      });
    }

    // B. Check password validity
    const isMatch = await owner.comparePassword(password);
    if (!isMatch) {
      owner.loginAttempts += 1;
      if (owner.loginAttempts >= 5) {
        owner.lockUntil = new Date(Date.now() + 30 * 60 * 1000); // 30 minutes lock
      }
      await owner.save();

      return res.status(401).json({
        success: false,
        code: 'INVALID_CREDENTIALS',
        message: 'invalid credentials',
      });
    }

    // C. Check portal state approvals
    if (!owner.isEmailVerified) {
      return res.status(403).json({
        success: false,
        code: 'EMAIL_UNVERIFIED',
        message: 'please verify your email before logging in',
      });
    }

    if (!owner.isApprovedByAdmin) {
      return res.status(403).json({
        success: false,
        code: 'PENDING_APPROVAL',
        message: 'your account is pending admin approval',
      });
    }

    // D. Successful authentication details update
    owner.loginAttempts = 0;
    owner.lockUntil = undefined;
    owner.lastLogin = new Date();

    // E. Spin access/refresh tokens
    const accessJti = uuidv4();
    const refreshJti = uuidv4();

    const accessToken = jwt.sign(
      { userId: owner._id.toString(), role: owner.role, jti: accessJti },
      accessSecret,
      { expiresIn: accessExpiry }
    );

    const refreshToken = jwt.sign(
      { userId: owner._id.toString(), jti: refreshJti },
      refreshSecret,
      { expiresIn: refreshExpiry }
    );

    const refreshSalt = await bcrypt.genSalt(10);
    owner.refreshTokenHash = await bcrypt.hash(refreshToken, refreshSalt);
    owner.deviceFingerprints = updateDeviceFingerprints(owner.deviceFingerprints, req.headers);
    await owner.save();

    // F. Set cookies and response
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      sameSite: 'strict',
      secure: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: '/api/auth',
    });

    const ownerResponse = owner.toObject();
    delete ownerResponse.password;
    delete ownerResponse.twoFactorSecret;
    delete ownerResponse.refreshTokenHash;

    return res.status(200).json({
      success: true,
      accessToken,
      owner: ownerResponse,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Sends a password reset link to requested owner mailboxes
 */
export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;

    const owner = await ClinicOwner.findOne({ email });
    if (!owner) {
      // Mitigate email enumeration attacks by returning standard success responses
      return res.status(200).json({
        success: true,
        message: 'If your email is registered, a password reset link has been dispatched.',
      });
    }

    // Generate password reset JWT with 1 hour expiry
    const resetSecret = process.env.JWT_EMAIL_SECRET || 'fallback_secure_jwt_email_secret_clinicbook';
    const rawResetToken = jwt.sign(
      { id: owner._id.toString(), email: owner.email },
      resetSecret,
      { expiresIn: '1h' }
    );

    const hashedToken = crypto
      .createHash('sha256')
      .update(rawResetToken)
      .digest('hex');

    owner.passwordResetToken = hashedToken;
    owner.passwordResetExpiry = new Date(Date.now() + 60 * 60 * 1000); // 1 Hour
    await owner.save();

    // Dispatch email
    const templatePath = path.join(__dirname, '../emailTemplates/passwordReset.html');
    let htmlContent = await fs.readFile(templatePath, 'utf8');

    const resetLink = `${clientUrl}/clinic/reset-password?token=${rawResetToken}`;
    htmlContent = htmlContent
      .replace(/{{ownerName}}/g, owner.name)
      .replace(/{{resetLink}}/g, resetLink);

    await sendEmail(email, 'Reset Your ClinicBook Password', htmlContent);

    return res.status(200).json({
      success: true,
      message: 'If your email is registered, a password reset link has been dispatched.',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Resets password with strength verification
 */
export const resetPassword = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        code: 'VALIDATION_ERROR',
        errors: errors.array().map((err) => ({ field: err.path, message: err.msg })),
      });
    }

    const { token } = req.params;
    const { newPassword } = req.body;

    let decoded;
    try {
      const resetSecret = process.env.JWT_EMAIL_SECRET || 'fallback_secure_jwt_email_secret_clinicbook';
      decoded = jwt.verify(token, resetSecret);
    } catch (err) {
      return res.status(400).json({
        success: false,
        code: 'INVALID_RESET_LINK',
        message: 'invalid or expired reset link',
      });
    }

    const hashedToken = crypto
      .createHash('sha256')
      .update(token)
      .digest('hex');

    const owner = await ClinicOwner.findOne({
      _id: decoded.id,
      passwordResetToken: hashedToken,
      passwordResetExpiry: { $gt: new Date() },
    });

    if (!owner) {
      return res.status(400).json({
        success: false,
        code: 'INVALID_RESET_LINK',
        message: 'invalid or expired reset link',
      });
    }

    // Set new plain password, model pre-save hook executes standard bcrypt hashes
    owner.password = newPassword;
    owner.passwordResetToken = undefined;
    owner.passwordResetExpiry = undefined;
    await owner.save();

    // Load success template and notify
    const templatePath = path.join(__dirname, '../emailTemplates/passwordChanged.html');
    let htmlContent = await fs.readFile(templatePath, 'utf8');

    const dateStr = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST';
    htmlContent = htmlContent
      .replace(/{{ownerName}}/g, owner.name)
      .replace(/{{dateTime}}/g, dateStr);

    await sendEmail(owner.email, 'Your ClinicBook Password Was Reset Successfully', htmlContent);

    return res.status(200).json({
      success: true,
      message: 'Password has been reset successfully',
    });
  } catch (error) {
    next(error);
  }
};
