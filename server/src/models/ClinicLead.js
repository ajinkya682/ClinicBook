import mongoose from 'mongoose';

const ClinicLeadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    clinicName: {
      type: String,
      trim: true,
    },
    city: {
      type: String,
      trim: true,
    },
    source: {
      type: String,
      enum: ['contactForm', 'careerPage', 'referral', 'direct'],
      default: 'contactForm',
    },
    message: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'converted', 'rejected'],
      default: 'new',
    },
    drip1Sent: { type: Boolean, default: false },
    drip2Sent: { type: Boolean, default: false },
    drip3Sent: { type: Boolean, default: false },
    drip4Sent: { type: Boolean, default: false },
    drip5Sent: { type: Boolean, default: false },
  },
  {
    timestamps: { createdAt: true, updatedAt: true },
  }
);

const ClinicLead = mongoose.model('ClinicLead', ClinicLeadSchema);

export default ClinicLead;
export { ClinicLead };
