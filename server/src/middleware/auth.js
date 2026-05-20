import jwt from 'jsonwebtoken';
import config from '../config/config.js';
import redisClient from '../services/redis.js';
import User from '../models/User.js';
import ClinicOwner from '../models/ClinicOwner.js';
import Doctor from '../models/Doctor.js';

// Access Secrets fallbacks to guarantee robust deployments
const accessSecret = process.env.JWT_ACCESS_SECRET || config.jwt.secret;

/**
 * Common token extraction helper from Authorization header
 */
const extractToken = (req) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  return authHeader.split(' ')[1];
};

/**
 * Patient Authorization Middleware
 */
const authenticatePatient = async (req, res, next) => {
  const token = extractToken(req);
  if (!token) {
    return res.status(401).json({
      success: false,
      code: 'NO_TOKEN_PROVIDED',
      message: 'Access denied. No authorization token was provided.',
    });
  }

  try {
    const decoded = jwt.verify(token, accessSecret);
    
    // Check Redis token blocklist
    if (decoded.jti) {
      const isRevoked = await redisClient.get(`blocklist:${decoded.jti}`);
      if (isRevoked) {
        return res.status(401).json({
          success: false,
          code: 'INVALID_TOKEN',
          message: 'Token has been revoked or logged out.',
        });
      }
    }

    const user = await User.findById(decoded.userId);
    if (!user || !user.isActive) {
      return res.status(401).json({
        success: false,
        code: 'USER_INACTIVE',
        message: 'Your patient account is inactive or deleted.',
      });
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        code: 'ACCESS_TOKEN_EXPIRED',
        message: 'Your authentication token has expired. Please refresh.',
      });
    }
    return res.status(401).json({
      success: false,
      code: 'INVALID_TOKEN',
      message: 'Authentication token is invalid or corrupt.',
    });
  }
};

/**
 * Clinic Owner Authorization Middleware
 */
const authenticateClinicOwner = async (req, res, next) => {
  const token = extractToken(req);
  if (!token) {
    return res.status(401).json({
      success: false,
      code: 'NO_TOKEN_PROVIDED',
      message: 'Access denied. No administrative token was provided.',
    });
  }

  try {
    const decoded = jwt.verify(token, accessSecret);

    if (decoded.jti) {
      const isRevoked = await redisClient.get(`blocklist:${decoded.jti}`);
      if (isRevoked) {
        return res.status(401).json({
          success: false,
          code: 'INVALID_TOKEN',
          message: 'Token has been revoked or logged out.',
        });
      }
    }

    const owner = await ClinicOwner.findById(decoded.userId);
    if (!owner) {
      return res.status(401).json({
        success: false,
        code: 'ACCOUNT_NOT_FOUND',
        message: 'Clinic Owner profile not found.',
      });
    }

    if (!owner.isEmailVerified) {
      return res.status(403).json({
        success: false,
        code: 'EMAIL_UNVERIFIED',
        message: 'Please verify your email before logging in.',
      });
    }

    if (!owner.isApprovedByAdmin) {
      return res.status(403).json({
        success: false,
        code: 'PENDING_APPROVAL',
        message: 'Your account is pending admin approval.',
      });
    }

    req.clinicOwner = owner;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        code: 'ACCESS_TOKEN_EXPIRED',
        message: 'Your administrative token has expired. Please refresh.',
      });
    }
    return res.status(401).json({
      success: false,
      code: 'INVALID_TOKEN',
      message: 'Authentication token is invalid or corrupt.',
    });
  }
};

/**
 * Super Admin Authorization Middleware
 */
const authenticateAdmin = async (req, res, next) => {
  // Leverages clinic owner authentication to fetch and check roles
  const token = extractToken(req);
  if (!token) {
    return res.status(401).json({
      success: false,
      code: 'NO_TOKEN_PROVIDED',
      message: 'Access denied. No administrative credentials provided.',
    });
  }

  try {
    const decoded = jwt.verify(token, accessSecret);

    if (decoded.jti) {
      const isRevoked = await redisClient.get(`blocklist:${decoded.jti}`);
      if (isRevoked) {
        return res.status(401).json({
          success: false,
          code: 'INVALID_TOKEN',
          message: 'Token has been revoked or logged out.',
        });
      }
    }

    const owner = await ClinicOwner.findById(decoded.userId);
    if (!owner || owner.role !== 'super_admin') {
      return res.status(403).json({
        success: false,
        code: 'FORBIDDEN',
        message: 'Access denied. Super-Admin privileges are required.',
      });
    }

    req.admin = owner;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        code: 'ACCESS_TOKEN_EXPIRED',
        message: 'Your token has expired.',
      });
    }
    return res.status(401).json({
      success: false,
      code: 'INVALID_TOKEN',
      message: 'Token is invalid.',
    });
  }
};

/**
 * Doctor Portal Authorization Middleware
 */
const authenticateDoctor = async (req, res, next) => {
  const token = extractToken(req);
  if (!token) {
    return res.status(401).json({
      success: false,
      code: 'NO_TOKEN_PROVIDED',
      message: 'Access denied. No doctor portal token provided.',
    });
  }

  try {
    const decoded = jwt.verify(token, accessSecret);

    if (decoded.jti) {
      const isRevoked = await redisClient.get(`blocklist:${decoded.jti}`);
      if (isRevoked) {
        return res.status(401).json({
          success: false,
          code: 'INVALID_TOKEN',
          message: 'Token has been revoked or logged out.',
        });
      }
    }

    const doctor = await Doctor.findById(decoded.userId);
    if (!doctor || !doctor.isActive) {
      return res.status(401).json({
        success: false,
        code: 'DOCTOR_INACTIVE',
        message: 'Your doctor profile is disabled or inactive.',
      });
    }

    req.doctor = doctor;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        code: 'ACCESS_TOKEN_EXPIRED',
        message: 'Your token has expired.',
      });
    }
    return res.status(401).json({
      success: false,
      code: 'INVALID_TOKEN',
      message: 'Token is invalid.',
    });
  }
};

/**
 * Optional Authentication Helper
 */
const optionalAuth = async (req, res, next) => {
  const token = extractToken(req);
  if (!token) {
    return next();
  }

  try {
    const decoded = jwt.verify(token, accessSecret);

    if (decoded.jti) {
      const isRevoked = await redisClient.get(`blocklist:${decoded.jti}`);
      if (isRevoked) {
        return next();
      }
    }

    const user = await User.findById(decoded.userId);
    if (user && user.isActive) {
      req.user = user;
    }
  } catch (error) {
    // Graceful silent skip, public layouts bypass Auth
  }
  next();
};

export {
  authenticatePatient,
  authenticateClinicOwner,
  authenticateAdmin,
  authenticateDoctor,
  optionalAuth,
};

export default {
  authenticatePatient,
  authenticateClinicOwner,
  authenticateAdmin,
  authenticateDoctor,
  optionalAuth,
};
