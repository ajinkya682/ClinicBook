import mongoose from 'mongoose';

const PlanLimitsSchema = new mongoose.Schema({
  bookingsPerMonth: {
    type: Number,
    default: -1, // -1 represents unlimited
  },
  videoConsultsPerMonth: {
    type: Number,
    default: -1,
  },
  healthRecordsStorageGB: {
    type: Number,
    default: -1,
  },
  familyMembersCount: {
    type: Number,
    default: -1,
  },
  aiQueriesPerMonth: {
    type: Number,
    default: -1,
  },
  doctorsCount: {
    type: Number,
    default: -1,
  },
  clinicsCount: {
    type: Number,
    default: -1,
  },
  appointmentsPerMonth: {
    type: Number,
    default: -1,
  },
  commissionRate: {
    type: Number,
    default: 5,
  },
}, { _id: false });

const PlanSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Plan name is required'],
      unique: true,
      trim: true,
    },
    displayName: {
      type: String,
      trim: true,
    },
    tagline: {
      type: String,
      trim: true,
    },
    color: {
      type: String,
      default: '#3b82f6',
    },
    isPopular: {
      type: Boolean,
      default: false,
    },
    sortOrder: {
      type: Number,
      default: 0,
    },
    targetUserType: {
      type: String,
      enum: ['patient', 'clinic'],
      required: [true, 'Target user type is required'],
    },
    monthlyPrice: {
      type: Number,
      required: [true, 'Monthly price is required'],
      min: [0, 'Price cannot be negative'],
    },
    annualPrice: {
      type: Number,
      required: [true, 'Annual price is required'],
      min: [0, 'Price cannot be negative'],
    },
    annualSavingsPercent: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    razorpayPlanIdMonthly: {
      type: String,
      trim: true,
    },
    razorpayPlanIdAnnual: {
      type: String,
      trim: true,
    },
    features: [
      {
        type: String,
        trim: true,
      },
    ],
    limits: {
      type: PlanLimitsSchema,
      default: () => ({}),
    },
  },
  {
    timestamps: true,
  }
);

const Plan = mongoose.model('Plan', PlanSchema);

export default Plan;
export { Plan };
