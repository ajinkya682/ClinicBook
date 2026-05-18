const mongoose = require('mongoose');

const SettingsSchema = new mongoose.Schema({
  platformName: {
    type: String,
    default: 'ClinicBook',
  },
  supportEmail: {
    type: String,
    default: 'support@clinicbook.com',
  },
  supportPhone: {
    type: String,
    default: '+919999999999',
  },
  defaultCommissionRate: {
    type: Number,
    default: 10, // 10%
    min: 0,
    max: 100,
  },
  taxRate: {
    type: Number,
    default: 18, // 18% GST standard in India for some digital assets
    min: 0,
  },
  otpExpiryMinutes: {
    type: Number,
    default: 5,
  },
  smsEnabled: {
    type: Boolean,
    default: true,
  },
  whatsappEnabled: {
    type: Boolean,
    default: true,
  },
  emailEnabled: {
    type: Boolean,
    default: true,
  },
  maintenanceMode: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Settings', SettingsSchema);
