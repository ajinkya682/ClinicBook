import mongoose from 'mongoose';

const EventTrackingSchema = new mongoose.Schema(
  {
    eventName: {
      type: String,
      required: [true, 'Event name is required'],
      trim: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
    },
    userType: {
      type: String,
    },
    sessionId: {
      type: String,
    },
    properties: {
      type: mongoose.Schema.Types.Mixed, // Storing ad-hoc payloads (clicks, page actions, elements)
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
    ipAddress: {
      type: String,
    },
    userAgent: {
      type: String,
    },
    pageUrl: {
      type: String,
    },
    referrer: {
      type: String,
    },
    variant: {
      type: String, // A/B test variant flags
    },
  },
  {
    timestamps: false, // Event tracking uses timestamp property explicitly
  }
);

// Indexes configuration
// Crucial for real-time funnel charts and analytics queries
EventTrackingSchema.index({ eventName: 1, timestamp: -1 });

const EventTracking = mongoose.model('EventTracking', EventTrackingSchema);

export default EventTracking;
export { EventTracking };
