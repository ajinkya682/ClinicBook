import mongoose from 'mongoose';

const WhatsappSessionSchema = new mongoose.Schema(
  {
    phone: {
      type: String,
      required: [true, 'WhatsApp phone number is required'],
      unique: true,
      trim: true,
    },
    state: {
      type: String,
      default: 'IDLE',
    },
    language: {
      type: String,
      default: 'en',
    },
    savedClinic: {
      id: String,
      name: String,
    },
    savedDoctor: {
      id: String,
      name: String,
    },
    savedDate: {
      type: String, // format "YYYY-MM-DD"
    },
    savedSlot: {
      type: String, // format "HH:MM"
    },
    lastActivityAt: {
      type: Date,
      default: Date.now,
    },
    messageCount: {
      type: Number,
      default: 0,
    },
    previousState: {
      type: String,
    },
    bookingAttempts: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes configuration
// Crucial for cron jobs cleaning expired chat sessions
WhatsappSessionSchema.index({ lastActivityAt: 1 });

const WhatsappSession = mongoose.model('WhatsappSession', WhatsappSessionSchema);

export default WhatsappSession;
export { WhatsappSession };
