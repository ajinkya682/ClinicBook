import mongoose from 'mongoose';

const AppointmentSchema = new mongoose.Schema(
  {
    bookingId: {
      type: String,
      required: [true, 'Booking ID is required'],
      unique: true,
      trim: true,
    },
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
    appointmentDate: {
      type: Date,
      required: [true, 'Appointment date is required'],
    },
    timeSlot: {
      type: String, // e.g. "10:30"
      required: [true, 'Time slot start is required'],
    },
    timeSlotEnd: {
      type: String, // e.g. "10:50"
      required: [true, 'Time slot end is required'],
    },
    consultationType: {
      type: String,
      enum: ['inPerson', 'video'],
      required: [true, 'Consultation type is required'],
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'checkedIn', 'completed', 'cancelled', 'noShow'],
      default: 'pending',
    },
    channel: {
      type: String,
      enum: ['app', 'whatsapp', 'walkin'],
      default: 'app',
    },
    paymentStatus: {
      type: String,
      enum: ['unpaid', 'pending', 'paid', 'refunded'],
      default: 'unpaid',
    },
    razorpayOrderId: {
      type: String,
    },
    razorpayPaymentId: {
      type: String,
    },
    consultationFee: {
      type: Number,
      required: [true, 'Consultation fee is required'],
      min: [0, 'Fee cannot be negative'],
    },
    notes: {
      type: String,
      maxlength: [500, 'Notes cannot exceed 500 characters'],
    },
    visitType: {
      type: String,
      enum: ['firstVisit', 'followUp'],
      default: 'firstVisit',
    },
    familyMemberId: {
      type: String, // Stored as string identifier linking User.familyMembers._id
    },
    sharedHealthProfile: {
      type: Boolean,
      default: false,
    },
    videoRoomId: {
      type: String, // Daily.co room name
    },
    videoRoomToken: {
      type: String,
    },
    videoRoomCreatedAt: {
      type: Date,
    },
    prescriptionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Prescription',
    },
    reviewRequested: {
      type: Boolean,
      default: false,
    },
    checkInTime: {
      type: Date,
    },
    actualStartTime: {
      type: Date,
    },
    actualEndTime: {
      type: Date,
    },
    waitTimeMinutes: {
      type: Number,
    },
    followUpRecommended: {
      type: Boolean,
    },
    followUpDate: {
      type: Date,
    },
    recurringGroupId: {
      type: String,
    },
    recurringSequenceNumber: {
      type: Number,
    },
    reminder24hSent: {
      type: Boolean,
      default: false,
    },
    reminder1hSent: {
      type: Boolean,
      default: false,
    },
    patientReminderPreference: {
      sms: { type: Boolean, default: true },
      whatsapp: { type: Boolean, default: true },
      email: { type: Boolean, default: true },
    },
    disputeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Dispute',
    },
    internalNotes: {
      type: String, // Clinic staff private annotations
    },
    cancelledBy: {
      type: String,
      enum: ['patient', 'clinic', 'admin'],
    },
    cancellationReason: {
      type: String,
    },
    refundAmount: {
      type: Number,
    },
    refundStatus: {
      type: String,
      enum: ['none', 'initiated', 'completed'],
      default: 'none',
    },
  },
  {
    timestamps: true,
  }
);

// Indexes configurations
AppointmentSchema.index({ doctorId: 1, appointmentDate: 1 });
AppointmentSchema.index({ clinicId: 1, appointmentDate: 1 });
AppointmentSchema.index({ bookingId: 1 }, { unique: true });
AppointmentSchema.index({ patientId: 1 });
AppointmentSchema.index({ status: 1 });
AppointmentSchema.index({ appointmentDate: 1 });

const Appointment = mongoose.model('Appointment', AppointmentSchema);

export default Appointment;
export { Appointment };
