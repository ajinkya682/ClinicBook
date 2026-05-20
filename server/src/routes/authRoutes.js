import express from 'express';
import { body } from 'express-validator';
import {
  sendOtp,
  verifyOtp,
  completeProfile,
  refreshToken,
  logout,
  register,
  verifyEmail,
  login,
  forgotPassword,
  resetPassword,
} from '../controllers/authController.js';
import { authenticatePatient } from '../middleware/auth.js';
import { loginLimiter } from '../middleware/rateLimit.js';

const router = express.Router();

// ==========================================
// PATIENT AUTHENTICATION ROUTING
// ==========================================

// 1. Trigger OTP SMS dispatch
router.post(
  '/otp/send',
  [
    body('phone')
      .trim()
      .notEmpty().withMessage('Phone number is required')
      .matches(/^\d{10}$/).withMessage('Phone number must be exactly 10 digits'),
  ],
  sendOtp
);

// 2. Validate OTP code and authenticate
router.post(
  '/otp/verify',
  [
    body('phone')
      .trim()
      .notEmpty().withMessage('Phone number is required')
      .matches(/^\d{10}$/).withMessage('Phone number must be exactly 10 digits'),
    body('code')
      .trim()
      .notEmpty().withMessage('Verification code is required')
      .isLength({ min: 6, max: 6 }).withMessage('Verification code must be exactly 6 digits'),
    body('fcmToken')
      .optional()
      .trim(),
  ],
  verifyOtp
);

// 3. Complete user profile onboarding details
router.post(
  '/profile/complete',
  authenticatePatient,
  [
    body('name')
      .trim()
      .notEmpty().withMessage('Name is required')
      .isLength({ max: 100 }).withMessage('Name cannot exceed 100 characters'),
    body('email')
      .optional({ checkFalsy: true })
      .trim()
      .isEmail().withMessage('Invalid email address format')
      .normalizeEmail(),
    body('dateOfBirth')
      .optional({ checkFalsy: true })
      .trim()
      .isISO8601().withMessage('Invalid date of birth format (must be YYYY-MM-DD)'),
    body('gender')
      .optional({ checkFalsy: true })
      .trim()
      .isIn(['Male', 'Female', 'Other', 'PreferNotToSay']).withMessage('Invalid gender value option'),
  ],
  completeProfile
);

// ==========================================
// SESSION MANAGEMENT ROUTING
// ==========================================

// 4. Silent token rotation
router.post('/refresh', refreshToken);

// 5. User logout (invalidates active JTI and cookie)
router.post('/logout', logout);

// ==========================================
// CLINIC OWNER AUTHENTICATION ROUTING
// ==========================================

// 6. Clinic administrator self-registration
router.post(
  '/clinic/register',
  [
    body('name')
      .trim()
      .notEmpty().withMessage('Name is required')
      .isLength({ max: 100 }).withMessage('Name cannot exceed 100 characters'),
    body('email')
      .trim()
      .notEmpty().withMessage('Email address is required')
      .isEmail().withMessage('Invalid email format')
      .normalizeEmail(),
    body('phone')
      .trim()
      .notEmpty().withMessage('Phone number is required'),
    body('password')
      .notEmpty().withMessage('Password is required')
      .isLength({ min: 8 }).withMessage('Password must be at least 8 characters long'),
    body('clinicName')
      .trim()
      .notEmpty().withMessage('Clinic name is required'),
    body('city')
      .optional()
      .trim(),
  ],
  register
);

// 7. Verify email address via secure verification token link
router.get('/clinic/verify-email/:token', verifyEmail);

// 8. Sign in clinic owner with rate limiting active
router.post(
  '/clinic/login',
  loginLimiter,
  [
    body('email')
      .trim()
      .notEmpty().withMessage('Email address is required')
      .isEmail().withMessage('Invalid email format'),
    body('password')
      .notEmpty().withMessage('Password is required'),
  ],
  login
);

// 9. Trigger password reset link dispatch email
router.post(
  '/clinic/forgot-password',
  [
    body('email')
      .trim()
      .notEmpty().withMessage('Email address is required')
      .isEmail().withMessage('Invalid email format'),
  ],
  forgotPassword
);

// 10. Establish new password from secure reset tokens
router.post(
  '/clinic/reset-password/:token',
  [
    body('newPassword')
      .notEmpty().withMessage('New password is required')
      .isLength({ min: 8 }).withMessage('Password must be at least 8 characters long'),
  ],
  resetPassword
);

export default router;
export { router as authRouter };
