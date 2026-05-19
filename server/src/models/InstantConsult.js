import mongoose from 'mongoose';

const InstantConsultSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Patient ID is required'],
    },
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Doctor',
    },
    appointmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Appointment',
    },
    requestedAt: {
      type: Date,
      default: Date.now,
    },
    respondedAt: {
      type: Date,
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'declined', 'expired'],
      default: 'pending',
    },
    complaint: {
      type: String,
      trim: true,
    },
    fee: {
      type: Number,
      required: [true, 'Consultation fee is required'],
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

const InstantConsult = mongoose.model('InstantConsult', InstantConsultSchema);

export default InstantConsult;
export { InstantConsult };
