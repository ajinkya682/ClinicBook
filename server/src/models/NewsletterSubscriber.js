import mongoose from 'mongoose';
import crypto from 'crypto';

const NewsletterSubscriberSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, 'Email address is required'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email address'],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    subscribedAt: {
      type: Date,
      default: Date.now,
    },
    unsubscribeToken: {
      type: String,
      unique: true,
    },
  },
  {
    timestamps: false,
  }
);

// Pre-save unsubscribe token generator
NewsletterSubscriberSchema.pre('save', function (next) {
  if (this.unsubscribeToken) {
    return next();
  }
  
  this.unsubscribeToken = crypto.randomBytes(32).toString('hex');
  next();
});

const NewsletterSubscriber = mongoose.model('NewsletterSubscriber', NewsletterSubscriberSchema);

export default NewsletterSubscriber;
export { NewsletterSubscriber };
