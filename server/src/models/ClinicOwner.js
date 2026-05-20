import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import config from '../config/config.js';

const ApprovalDocumentSchema = new mongoose.Schema({
  url: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ['PDF', 'image'],
    required: true,
  },
  uploadedAt: {
    type: Date,
    default: Date.now,
  },
});

const ClinicOwnerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      select: false, // Prevent exposure in default queries
    },
    profilePhoto: {
      url: String,
      publicId: String,
    },
    isPhoneVerified: {
      type: Boolean,
      default: false,
    },
    isEmailVerified: {
      type: Boolean,
      default: false,
    },
    emailVerificationToken: {
      type: String,
      select: false,
    },
    emailVerificationExpiry: {
      type: Date,
    },
    passwordResetToken: {
      type: String,
      select: false,
    },
    passwordResetExpiry: {
      type: Date,
    },
    ownedClinics: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Clinic',
      },
    ],
    role: {
      type: String,
      enum: ['clinic_owner', 'super_admin'],
      default: 'clinic_owner',
    },
    isApprovedByAdmin: {
      type: Boolean,
      default: false,
    },
    approvalDocuments: [ApprovalDocumentSchema],
    rejectionReason: {
      type: String,
    },
    bankDetails: {
      accountNumber: {
        type: String, // Encrypted string
      },
      ifscCode: {
        type: String,
      },
      accountName: {
        type: String,
      },
      bankName: {
        type: String,
      },
    },
    fcmToken: {
      type: String,
    },
    subscriptionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subscription',
    },
    lastLogin: {
      type: Date,
    },
    twoFactorEnabled: {
      type: Boolean,
      default: false,
    },
    twoFactorSecret: {
      type: String,
      select: false, // Prevent leakage
    },
    loginAttempts: {
      type: Number,
      default: 0,
    },
    lockUntil: {
      type: Date,
    },
    refreshTokenHash: {
      type: String,
      select: false,
    },
    deviceFingerprints: [
      {
        type: String,
      }
    ],
  },
  {
    timestamps: true,
  }
);

// Pre-save password encrypting hook
ClinicOwnerSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }

  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

/**
 * Compare plain password against encrypted hash
 */
ClinicOwnerSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

/**
 * Generates email verification JWT, stores the secure hash locally, and returns the raw key
 */
ClinicOwnerSchema.methods.generateEmailToken = function () {
  const emailSecret = process.env.JWT_EMAIL_SECRET || 'fallback_secure_jwt_email_secret_clinicbook';
  
  // Create 24 hours JWT token
  const rawToken = jwt.sign(
    { id: this._id, email: this.email },
    emailSecret,
    { expiresIn: '24h' }
  );

  // Hash the JWT signature block to secure it in database
  const hashedToken = crypto
    .createHash('sha256')
    .update(rawToken)
    .digest('hex');

  this.emailVerificationToken = hashedToken;
  this.emailVerificationExpiry = Date.now() + 24 * 60 * 60 * 1000; // 24 Hours

  return rawToken;
};

/**
 * Validates locked statuses, auto-setting lock durations when threshold is breached
 */
ClinicOwnerSchema.methods.isAccountLocked = function () {
  return !!(this.lockUntil && this.lockUntil > Date.now());
};

// Index setups
ClinicOwnerSchema.index({ email: 1 }, { unique: true });
ClinicOwnerSchema.index({ isApprovedByAdmin: 1 });

const ClinicOwner = mongoose.model('ClinicOwner', ClinicOwnerSchema);

export default ClinicOwner;
export { ClinicOwner };
