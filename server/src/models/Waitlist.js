import mongoose from 'mongoose';

const WaitlistSchema = new mongoose.Schema(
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
    date: {
      type: Date,
      required: [true, 'Waitlist targeted date is required'],
    },
    timeSlot: {
      type: String, // Preferred slot, e.g. "11:00"
    },
    notified: {
      type: Boolean,
      default: false,
    },
    notifiedAt: {
      type: Date,
    },
    booked: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Waitlist = mongoose.model('Waitlist', WaitlistSchema);

export default Waitlist;
export { Waitlist };
