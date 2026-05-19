import mongoose from 'mongoose';

const ReviewSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Patient ID is required'],
    },
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Doctor',
      required: [true, 'Doctor ID is required'],
    },
    clinicId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Clinic',
      required: [true, 'Clinic ID is required'],
    },
    appointmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Appointment',
      required: [true, 'Appointment ID is required'],
    },
    overallRating: {
      type: Number,
      required: [true, 'Overall rating is required'],
      min: 1,
      max: 5,
    },
    doctorRating: {
      type: Number,
      min: 1,
      max: 5,
    },
    waitTimeRating: {
      type: Number,
      min: 1,
      max: 5,
    },
    facilityRating: {
      type: Number,
      min: 1,
      max: 5,
    },
    staffBehaviorRating: {
      type: Number,
      min: 1,
      max: 5,
    },
    valueForMoneyRating: {
      type: Number,
      min: 1,
      max: 5,
    },
    comment: {
      type: String,
      maxlength: [1000, 'Comment cannot exceed 1000 characters'],
      trim: true,
    },
    photos: [
      {
        url: String,
        publicId: String,
      },
    ],
    reply: {
      type: String,
      trim: true,
    },
    repliedAt: {
      type: Date,
    },
    isVisible: {
      type: Boolean,
      default: true,
    },
    isFlagged: {
      type: Boolean,
      default: false,
    },
    flagReason: {
      type: String,
      trim: true,
    },
    helpfulVoters: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    helpfulCount: {
      type: Number,
      default: 0,
    },
    verifiedVisit: {
      type: Boolean,
      default: true, // Platforms are restricted to verified booking visits
    },
  },
  {
    timestamps: true,
  }
);

// Indexes configuration
// Compound unique index on patientId and appointmentId to prevent double reviews on the same visit
ReviewSchema.index({ patientId: 1, appointmentId: 1 }, { unique: true });
ReviewSchema.index({ clinicId: 1 });
ReviewSchema.index({ doctorId: 1 });

const Review = mongoose.model('Review', ReviewSchema);

export default Review;
export { Review };
