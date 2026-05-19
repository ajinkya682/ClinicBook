import mongoose from 'mongoose';

const AnnouncementBannerSchema = new mongoose.Schema({
  text: {
    type: String,
    default: '',
  },
  isActive: {
    type: Boolean,
    default: false,
  },
  color: {
    type: String,
    enum: ['info', 'warning', 'error'],
    default: 'info',
  },
}, { _id: false });

const SpecializationItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  icon: {
    type: String, // Lucide SVG or icon code
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, { _id: false });

const SettingsSchema = new mongoose.Schema(
  {
    // Single document pattern using a hardcoded identifier enforced at schema level
    _id: {
      type: mongoose.Schema.Types.ObjectId,
      default: () => new mongoose.Types.ObjectId('65f81bf8f6b8ca25d8888888'),
    },
    commissionRate: {
      type: Number,
      default: 5,
      min: 0,
      max: 100,
    },
    maxAdvanceBookingDays: {
      type: Number,
      default: 30,
      min: 1,
      max: 365,
    },
    otpExpirySeconds: {
      type: Number,
      default: 300, // 5 Minutes
    },
    whatsappSessionExpiryMinutes: {
      type: Number,
      default: 60, // 1 Hour
    },
    announcementBanner: {
      type: AnnouncementBannerSchema,
      default: () => ({}),
    },
    featuredClinicsLimit: {
      type: Number,
      default: 10,
    },
    minimumWithdrawalAmount: {
      type: Number,
      default: 500, // Minimum payout withdrawal limit in INR
    },
    whatsappTemplates: {
      greeting: {
        type: String,
        default: 'Hello {{patientName}}, welcome to ClinicBook. How can we assist you today?',
      },
      bookingConfirmation: {
        type: String,
        default: 'Your appointment is confirmed for {{date}} at {{time}} with Dr. {{doctorName}} at {{clinicName}}.',
      },
      bookingCancellation: {
        type: String,
        default: 'Your appointment booked with Dr. {{doctorName}} on {{date}} has been cancelled.',
      },
      queueReminder: {
        type: String,
        default: 'Reminder: There are {{queueCount}} patients ahead of you in the queue. Please arrive at the clinic soon.',
      },
    },
    specializations: {
      type: [SpecializationItemSchema],
      default: () => [
        { name: 'General Physician', icon: 'stethoscope', isActive: true },
        { name: 'Pediatrician', icon: 'baby', isActive: true },
        { name: 'Dermatologist', icon: 'sparkles', isActive: true },
        { name: 'Cardiologist', icon: 'heart', isActive: true },
        { name: 'Dentist', icon: 'smile', isActive: true },
        { name: 'Gynecologist', icon: 'female', isActive: true },
      ],
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

const Settings = mongoose.model('Settings', SettingsSchema);

export default Settings;
export { Settings };
