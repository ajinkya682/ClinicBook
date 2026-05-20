import mongoose from 'mongoose';
import { differenceInYears } from 'date-fns';

const WalletTransactionSchema = new mongoose.Schema({
  amount: {
    type: Number,
    required: true,
  },
  type: {
    type: String,
    enum: ['credit', 'debit'],
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  razorpayPaymentId: {
    type: String,
  },
});

const PointsHistorySchema = new mongoose.Schema({
  action: {
    type: String,
    required: true,
  },
  points: {
    type: Number,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  relatedId: {
    type: mongoose.Schema.Types.ObjectId,
  },
});

const FamilyMemberSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Family member name is required'],
    trim: true,
  },
  relationship: {
    type: String,
    enum: ['spouse', 'child', 'parent', 'sibling', 'other'],
    required: [true, 'Relationship is required'],
  },
  dateOfBirth: {
    type: Date,
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other', 'PreferNotToSay'],
  },
  bloodGroup: {
    type: String,
    enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
  },
  photo: {
    url: String,
    publicId: String,
  },
  allergies: [
    {
      type: String,
      trim: true,
    },
  ],
  chronicConditions: [
    {
      type: String,
      trim: true,
    },
  ],
});

const UserSchema = new mongoose.Schema(
  {
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      unique: true,
      trim: true,
      match: [/^\d{10}$/, 'Phone number must be exactly 10 digits'],
    },
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      lowercase: true,
      trim: true,
      sparse: true,
      unique: true,
    },
    profilePhoto: {
      url: {
        type: String,
      },
      publicId: {
        type: String,
      },
    },
    dateOfBirth: {
      type: Date,
    },
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Other', 'PreferNotToSay'],
    },
    bloodGroup: {
      type: String,
      enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
    },
    height: {
      type: Number, // In centimeters
    },
    weight: {
      type: Number, // In kilograms
    },
    address: {
      street: String,
      area: String,
      city: String,
      state: String,
      pincode: String,
      landmark: String,
      coordinates: {
        type: {
          type: String,
          enum: ['Point'],
          default: 'Point',
        },
        coordinates: {
          type: [Number], // [longitude, latitude]
          default: [0, 0],
        },
      },
    },
    preferredLanguage: {
      type: String,
      enum: ['en', 'hi', 'mr', 'gu'],
      default: 'en',
    },
    fcmToken: {
      type: String,
    },
    savedClinics: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Clinic',
      },
    ],
    isPhoneVerified: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    role: {
      type: String,
      default: 'patient',
    },
    walletBalance: {
      type: Number,
      default: 0,
      min: [0, 'Wallet balance cannot be negative'],
    },
    walletTransactions: [WalletTransactionSchema],
    clinicCashBalance: {
      type: Number,
      default: 0,
    },
    pointsHistory: [PointsHistorySchema],
    referralCode: {
      type: String,
      unique: true,
      sparse: true,
    },
    referredBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    lifetimeBookings: {
      type: Number,
      default: 0,
    },
    tier: {
      type: String,
      enum: ['bronze', 'silver', 'gold', 'platinum'],
      default: 'bronze',
    },
    familyMembers: [FamilyMemberSchema],
    healthProfile: {
      allergies: [
        {
          type: String,
          trim: true,
        },
      ],
      chronicConditions: [
        {
          type: String,
          trim: true,
        },
      ],
      currentMedications: [
        {
          type: String,
          trim: true,
        },
      ],
      emergencyContact: {
        name: String,
        phone: String,
        relationship: String,
      },
    },
    searchHistory: {
      type: [String],
      validate: [
        (val) => val.length <= 10,
        'Search history cannot exceed 10 records',
      ],
    },
    subscriptionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subscription',
    },
    isProfileComplete: {
      type: Boolean,
      default: false,
    },
    lastSeen: {
      type: Date,
      default: Date.now,
    },
    notificationPreferences: {
      inApp: { type: Boolean, default: true },
      push: { type: Boolean, default: true },
      whatsapp: { type: Boolean, default: true },
      email: { type: Boolean, default: true },
      sms: { type: Boolean, default: true },
    },
    deviceInfo: {
      os: String,
      browser: String,
      ip: String,
      lastLoginAt: Date,
    },
    deviceFingerprints: [
      {
        type: String,
      }
    ],
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual BMI calculation: Weight (kg) / Height^2 (meters)
UserSchema.virtual('bmi').get(function () {
  if (!this.height || !this.weight) return null;
  const heightInMeters = this.height / 100;
  return Number((this.weight / (heightInMeters * heightInMeters)).toFixed(2));
});

// Virtual age calculation using date-fns
UserSchema.virtual('age').get(function () {
  if (!this.dateOfBirth) return null;
  return differenceInYears(new Date(), new Date(this.dateOfBirth));
});

// Instance Method to dynamic check and return appropriate tier level
UserSchema.methods.getTier = function () {
  const bookings = this.lifetimeBookings;
  if (bookings >= 50) return 'platinum';
  if (bookings >= 20) return 'gold';
  if (bookings >= 5) return 'silver';
  return 'bronze';
};

// Pre-save referral code generator
UserSchema.pre('save', async function (next) {
  if (this.isModified('lifetimeBookings')) {
    this.tier = this.getTier();
  }

  if (this.referralCode) {
    return next();
  }

  try {
    let code = '';
    let isUnique = false;
    const namePrefix = (this.name || 'PAT')
      .replace(/[^a-zA-Z]/g, '')
      .substring(0, 3)
      .toUpperCase();

    // Collision check loop
    while (!isUnique) {
      const randChars = Math.random().toString(36).substring(2, 6).toUpperCase();
      code = `${namePrefix}${randChars}`;

      const exists = await mongoose.models.User.findOne({ referralCode: code });
      if (!exists) {
        isUnique = true;
      }
    }

    this.referralCode = code;
    next();
  } catch (error) {
    next(error);
  }
});

// Indexing setups
UserSchema.index({ 'address.coordinates': '2dsphere' });
UserSchema.index({ phone: 1 }, { unique: true });
UserSchema.index({ email: 1 }, { unique: true, sparse: true });
UserSchema.index({ referralCode: 1 }, { unique: true, sparse: true });
UserSchema.index({ tier: 1 });

const User = mongoose.model('User', UserSchema);

export default User;
export { User };
