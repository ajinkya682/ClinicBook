import mongoose from 'mongoose';
import slugify from 'slugify';

const OpeningHoursDaySchema = new mongoose.Schema({
  open: {
    type: Boolean,
    default: true,
  },
  startTime: {
    type: String, // e.g. "09:00"
    default: "09:00",
  },
  endTime: {
    type: String, // e.g. "18:00"
    default: "18:00",
  },
  breakStart: {
    type: String, // e.g. "13:00"
  },
  breakEnd: {
    type: String, // e.g. "14:00"
  },
}, { _id: false });

const ClinicPhotoSchema = new mongoose.Schema({
  url: {
    type: String,
    required: true,
  },
  publicId: {
    type: String,
    required: true,
  },
  order: {
    type: Number,
    default: 0,
  },
}, { _id: false });

const ClinicSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Clinic name is required'],
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
    },
    description: {
      type: String,
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ClinicOwner',
      required: [true, 'Owner ID is required'],
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        required: true,
      },
    },
    address: {
      street: String,
      area: String,
      city: String,
      state: String,
      pincode: String,
      landmark: String,
      formattedAddress: {
        type: String, // Full display address
      },
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    alternatePhone: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
    },
    website: {
      type: String,
      trim: true,
    },
    coverPhoto: {
      url: String,
      publicId: String,
    },
    photos: [ClinicPhotoSchema],
    specializations: [
      {
        type: String,
        trim: true,
      },
    ],
    openingHours: {
      monday: { type: OpeningHoursDaySchema, default: () => ({}) },
      tuesday: { type: OpeningHoursDaySchema, default: () => ({}) },
      wednesday: { type: OpeningHoursDaySchema, default: () => ({}) },
      thursday: { type: OpeningHoursDaySchema, default: () => ({}) },
      friday: { type: OpeningHoursDaySchema, default: () => ({}) },
      saturday: { type: OpeningHoursDaySchema, default: () => ({}) },
      sunday: { type: OpeningHoursDaySchema, default: () => ({}) },
    },
    holidays: [
      {
        type: Date,
      },
    ],
    doctors: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Doctor',
      },
    ],
    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    totalReviews: {
      type: Number,
      default: 0,
    },
    totalBookings: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    verificationLevel: {
      type: Number,
      enum: [1, 2, 3],
      default: 1,
    },
    subscriptionPlan: {
      type: String,
      enum: ['starter', 'growth', 'professional', 'enterprise'],
      default: 'starter',
    },
    planExpiresAt: {
      type: Date,
    },
    commissionRate: {
      type: Number,
      default: 5,
      min: 0,
      max: 100,
    },
    customColors: {
      primary: {
        type: String,
        default: '#3b82f6', // Tailwinds Blue-500 fallback
      },
      secondary: {
        type: String,
        default: '#1e3a8a', // Darker Blue-900 fallback
      },
    },
    isWhiteLabel: {
      type: Boolean,
      default: false,
    },
    whiteLabelDomain: {
      type: String,
      unique: true,
      sparse: true,
    },
    hasLabServices: {
      type: Boolean,
      default: false,
    },
    hasPharmacy: {
      type: Boolean,
      default: false,
    },
    hasAmbulance: {
      type: Boolean,
      default: false,
    },
    has24hEmergency: {
      type: Boolean,
      default: false,
    },
    amenities: [
      {
        type: String,
        trim: true,
      },
    ],
    insuranceAccepted: [
      {
        type: String,
        trim: true,
      },
    ],
    paymentMethods: [
      {
        type: String,
        trim: true,
      },
    ],
    isFeatured: {
      type: Boolean,
      default: false,
    },
    featuredUntil: {
      type: Date,
    },
    reviewSummary: {
      type: String,
    },
    reviewSummaryUpdatedAt: {
      type: Date,
    },
    bookingLeadTime: {
      type: Number, // In hours
      default: 1,
      min: 0,
    },
    maxAdvanceBookingDays: {
      type: Number,
      default: 30,
      min: 1,
      max: 365,
    },
    autoConfirm: {
      type: Boolean,
      default: true,
    },
    requiresUpfrontPayment: {
      type: Boolean,
      default: false,
    },
    averageWaitTime: {
      type: Number, // In minutes
    },
    totalRevenue: {
      type: Number,
      default: 0,
    },
    lastBookingAt: {
      type: Date,
    },
    razorpayCustomerId: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

// Pre-save slug generator hook
ClinicSchema.pre('save', async function (next) {
  if (!this.isModified('name')) {
    return next();
  }

  try {
    const baseSlug = slugify(this.name, { lowercase: true, strict: true });
    let proposedSlug = baseSlug;
    let counter = 1;
    let isUnique = false;

    // Increment loops to ensure unique slugs
    while (!isUnique) {
      const exists = await mongoose.models.Clinic.findOne({ slug: proposedSlug });
      if (!exists || exists._id.equals(this._id)) {
        isUnique = true;
      } else {
        proposedSlug = `${baseSlug}-${counter}`;
        counter++;
      }
    }

    this.slug = proposedSlug;
    next();
  } catch (error) {
    next(error);
  }
});

// Indexes configuration
ClinicSchema.index({ location: '2dsphere' });
ClinicSchema.index({ name: 'text', specializations: 'text' });
ClinicSchema.index({ slug: 1 }, { unique: true });
ClinicSchema.index({ ownerId: 1 });
ClinicSchema.index({ isActive: 1, isVerified: 1 });
ClinicSchema.index({ isFeatured: 1, featuredUntil: 1 });

const Clinic = mongoose.model('Clinic', ClinicSchema);

export default Clinic;
export { Clinic };
