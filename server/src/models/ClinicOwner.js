import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const ClinicOwnerSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      maxlength: [100, 'Full name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email address'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [8, 'Password must be at least 8 characters long'],
      select: false, // Prevents accidental leakage in query payloads
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      unique: true,
      trim: true,
      match: [/^\d{10}$/, 'Phone number must be exactly 10 digits without prefixes'],
    },
    role: {
      type: String,
      enum: ['clinic_owner', 'super_admin'],
      default: 'clinic_owner',
    },
    isEmailVerified: {
      type: Boolean,
      default: false,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    verificationStatus: {
      type: String,
      enum: ['pending', 'documents_uploaded', 'approved', 'rejected'],
      default: 'pending',
    },
    // Multi-clinic references owned by this profile
    clinics: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Clinic',
      },
    ],
    // Subscription details mapping active plans
    subscription: {
      planId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Plan',
      },
      status: {
        type: String,
        enum: ['active', 'inactive', 'past_due', 'trialing'],
        default: 'inactive',
      },
      expiresAt: {
        type: Date,
      },
      paymentGatewaySubscriptionId: {
        type: String,
      },
    },
    // Brute Force Lock Security parameters
    loginAttempts: {
      type: Number,
      required: true,
      default: 0,
    },
    lockUntil: {
      type: Number,
    },
  },
  {
    timestamps: true,
  }
);

/**
 * Pre-Save Password Encryption Hook
 */
ClinicOwnerSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }
  
  try {
    const salt = await bcrypt.genSalt(12); // Strong encryption standard
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

/**
 * Password matching helper method
 */
ClinicOwnerSchema.methods.comparePassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

/**
 * Brute force validation helper
 */
ClinicOwnerSchema.methods.isLocked = function () {
  return !!(this.lockUntil && this.lockUntil > Date.now());
};

const ClinicOwner = mongoose.model('ClinicOwner', ClinicOwnerSchema);

export default ClinicOwner;
export { ClinicOwner };
