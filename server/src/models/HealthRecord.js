import mongoose from 'mongoose';

const HealthRecordSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Patient ID is required'],
    },
    type: {
      type: String,
      enum: ['prescription', 'labReport', 'scan', 'vaccination', 'medicalCertificate', 'other'],
      required: [true, 'Record type category is required'],
    },
    title: {
      type: String,
      required: [true, 'Record title is required'],
      trim: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
    notes: {
      type: String,
      trim: true,
    },
    fileUrl: {
      type: String,
    },
    filePublicId: {
      type: String,
    },
    fileType: {
      type: String,
      enum: ['image', 'pdf'],
    },
    isFromAppointment: {
      type: Boolean,
      default: false,
    },
    appointmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Appointment',
    },
    isShared: {
      type: Boolean,
      default: false,
    },
    sharedToken: {
      type: String, // Encrypted unique link sharing token
    },
    sharedUntil: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes configuration
HealthRecordSchema.index({ patientId: 1, type: 1 });

const HealthRecord = mongoose.model('HealthRecord', HealthRecordSchema);

export default HealthRecord;
export { HealthRecord };
