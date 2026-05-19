import mongoose from 'mongoose';

const SubscriptionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: [true, 'User ID is required'],
    },
    userType: {
      type: String,
      enum: ['patient', 'clinicOwner'],
      required: [true, 'User type is required'],
    },
    planId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Plan',
      required: [true, 'Plan ID is required'],
    },
    razorpaySubscriptionId: {
      type: String,
      trim: true,
    },
    razorpayCustomerId: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ['trial', 'active', 'pastDue', 'cancelled', 'expired', 'halted'],
      required: true,
      default: 'trial',
    },
    currentPeriodStart: {
      type: Date,
      default: Date.now,
    },
    currentPeriodEnd: {
      type: Date,
    },
    trialEnd: {
      type: Date,
    },
    cancelAtPeriodEnd: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Subscription = mongoose.model('Subscription', SubscriptionSchema);

export default Subscription;
export { Subscription };
