import mongoose from 'mongoose';

const NotificationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: [true, 'User ID is required'],
    },
    userType: {
      type: String,
      required: [true, 'User type is required'],
    },
    title: {
      type: String,
      required: [true, 'Notification title is required'],
      trim: true,
    },
    body: {
      type: String,
      required: [true, 'Notification body is required'],
      trim: true,
    },
    type: {
      type: String,
      enum: ['booking', 'review', 'chat', 'payment', 'queue', 'system'],
      required: [true, 'Notification category type is required'],
    },
    relatedId: {
      type: mongoose.Schema.Types.ObjectId,
    },
    isRead: {
      type: Boolean,
      default: false,
    },
    readAt: {
      type: Date,
    },
    channel: {
      type: String, // inApp, push, sms, whatsapp, email
      default: 'inApp',
    },
  },
  {
    timestamps: true,
  }
);

// Optimize query performances on user-unread counts
NotificationSchema.index({ userId: 1, isRead: 1 });

const Notification = mongoose.model('Notification', NotificationSchema);

export default Notification;
export { Notification };
