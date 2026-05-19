import mongoose from 'mongoose';

const DoctorAvailabilityOverrideSchema = new mongoose.Schema(
  {
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Doctor',
      required: [true, 'Doctor ID is required'],
    },
    date: {
      type: Date,
      required: [true, 'Override target date is required'],
    },
    isAvailable: {
      type: Boolean,
      required: true,
      default: false,
    },
    reason: {
      type: String,
      trim: true,
    },
    startTime: {
      type: String, // format "HH:MM", overrides default shift starts
    },
    endTime: {
      type: String, // format "HH:MM", overrides default shift ends
    },
  },
  {
    timestamps: true,
  }
);

// Compound unique index blocks duplicate overrides for a doctor on a single day
DoctorAvailabilityOverrideSchema.index({ doctorId: 1, date: 1 }, { unique: true });

const DoctorAvailabilityOverride = mongoose.model(
  'DoctorAvailabilityOverride',
  DoctorAvailabilityOverrideSchema
);

export default DoctorAvailabilityOverride;
export { DoctorAvailabilityOverride };
