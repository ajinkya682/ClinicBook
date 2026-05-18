import mongoose from 'mongoose';

const PlanSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Plan name is required'],
      unique: true,
      trim: true,
      maxlength: [50, 'Plan name cannot exceed 50 characters'],
    },
    code: {
      type: String,
      required: [true, 'Plan shorthand code is required'],
      unique: true,
      trim: true,
      lowercase: true,
    },
    type: {
      type: String,
      enum: ['clinic', 'patient'],
      required: [true, 'Plan category type is required'],
      default: 'clinic',
    },
    price: {
      type: Number,
      required: [true, 'Base catalog price is required'],
      min: [0, 'Base price cannot be negative'],
    },
    billingPeriod: {
      type: String,
      enum: ['monthly', 'yearly', 'lifetime'],
      default: 'monthly',
    },
    features: [
      {
        type: String,
        trim: true,
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Plan = mongoose.model('Plan', PlanSchema);

export default Plan;
export { Plan };
