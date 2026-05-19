import mongoose from 'mongoose';

const ChatSchema = new mongoose.Schema(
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
    lastMessageAt: {
      type: Date,
      default: Date.now,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    patientUnreadCount: {
      type: Number,
      default: 0,
    },
    clinicUnreadCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Compound unique index prevents redundant multiple active chats between patient and clinic
ChatSchema.index({ patientId: 1, clinicId: 1 }, { unique: true });

const Chat = mongoose.model('Chat', ChatSchema);

export default Chat;
export { Chat };
