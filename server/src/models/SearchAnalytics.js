import mongoose from 'mongoose';

const SearchAnalyticsSchema = new mongoose.Schema(
  {
    query: {
      type: String,
      trim: true,
    },
    specialty: {
      type: String,
      trim: true,
    },
    resultsCount: {
      type: Number,
      default: 0,
    },
    clickedClinicId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Clinic',
    },
    clickedDoctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Doctor',
    },
    city: {
      type: String,
      trim: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: false, // No default update fields needed for append-only logs
  }
);

// Indexes configuration
// Crucial for reporting pipelines and calculating top medical services
SearchAnalyticsSchema.index({ specialty: 1, date: -1 });

const SearchAnalytics = mongoose.model('SearchAnalytics', SearchAnalyticsSchema);

export default SearchAnalytics;
export { SearchAnalytics };
