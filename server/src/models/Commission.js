import mongoose from 'mongoose';

const CommissionSchema = new mongoose.Schema(
  {
    appointmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Appointment',
      required: [true, 'Appointment ID is required'],
      unique: true,
    },
    clinicId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Clinic',
      required: [true, 'Clinic ID is required'],
    },
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Doctor',
      required: [true, 'Doctor ID is required'],
    },
    grossAmount: {
      type: Number,
      required: [true, 'Gross transaction value is required'],
      min: 0,
    },
    commissionRate: {
      type: Number,
      required: [true, 'Commission rate percent is required'],
      min: 0,
      max: 100,
    },
    commissionAmount: {
      type: Number,
      required: [true, 'Commission amount is required'],
      min: 0,
    },
    clinicAmount: {
      type: Number,
      required: [true, 'Clinic payout amount is required'],
      min: 0,
    },
    status: {
      type: String,
      enum: ['pending', 'released', 'refunded'],
      default: 'pending',
    },
    releasedAt: {
      type: Date,
    },
    razorpayTransferId: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Optimize payouts listing lookups
CommissionSchema.index({ appointmentId: 1 }, { unique: true });

const Commission = mongoose.model('Commission', CommissionSchema);

export default Commission;
export { Commission };
