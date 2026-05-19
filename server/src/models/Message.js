import mongoose from 'mongoose';

const MessageSchema = new mongoose.Schema(
  {
    chatId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Chat',
      required: [true, 'Chat ID is required'],
    },
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      required: [true, 'Sender ID is required'],
    },
    senderType: {
      type: String,
      enum: ['patient', 'clinic'],
      required: [true, 'Sender type is required'],
    },
    text: {
      type: String,
      required: [true, 'Message text content is required'],
      maxlength: [2000, 'Message cannot exceed 2000 characters'],
      trim: true,
    },
    isRead: {
      type: Boolean,
      default: false,
    },
    readAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes configuration
MessageSchema.index({ chatId: 1 });

const Message = mongoose.model('Message', MessageSchema);

export default Message;
export { Message };
