import mongoose from 'mongoose';

const AdminNoteSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
}, { _id: false });

const DisputeSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Patient ID is required'],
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
    category: {
      type: String,
      enum: ['noshowdoctor', 'noshowpatient', 'qualityissue', 'paymentissue', 'other'],
      required: [true, 'Dispute category is required'],
    },
    description: {
      type: String,
      required: [true, 'Dispute description is required'],
      trim: true,
    },
    status: {
      type: String,
      enum: ['open', 'investigating', 'resolved', 'closed'],
      default: 'open',
    },
    resolution: {
      type: String,
      trim: true,
    },
    adminNotes: [AdminNoteSchema],
  },
  {
    timestamps: true,
  }
);

const Dispute = mongoose.model('Dispute', DisputeSchema);

export default Dispute;
export { Dispute };
