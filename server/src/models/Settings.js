import mongoose from 'mongoose';

const SettingsSchema = new mongoose.Schema(
  {
    platformName: {
      type: String,
      required: true,
      default: 'ClinicBook Enterprise',
    },
    contactEmail: {
      type: String,
      required: true,
      default: 'support@clinicbook.com',
    },
    commissionRate: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
      default: 10, // Default 10% platform fee
    },
    taxRate: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
      default: 18, // Default 18% GST standard index
    },
    loyaltyConfig: {
      pointsPerBooking: {
        type: Number,
        default: 10,
      },
      valuePerPoint: {
        type: Number,
        default: 0.1, // 1 loyalty point = 0.1 INR
      },
    },
  },
  {
    timestamps: true,
  }
);

const Settings = mongoose.model('Settings', SettingsSchema);

export default Settings;
export { Settings };
