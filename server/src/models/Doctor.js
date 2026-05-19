import mongoose from 'mongoose';

const QualificationSchema = new mongoose.Schema({
  degree: { type: String, required: true },
  institute: { type: String, required: true },
  year: { type: Number, required: true },
}, { _id: false });

const AwardSchema = new mongoose.Schema({
  title: { type: String, required: true },
  year: { type: Number, required: true },
}, { _id: false });

const PublicationSchema = new mongoose.Schema({
  title: { type: String, required: true },
  journal: { type: String },
  year: { type: Number },
  url: { type: String },
}, { _id: false });

const ScheduleDaySchema = new mongoose.Schema({
  open: { type: Boolean, default: true },
  startTime: { type: String, default: "09:00" },
  endTime: { type: String, default: "17:00" },
  breakStart: { type: String, default: "13:00" },
  breakEnd: { type: String, default: "14:00" },
}, { _id: false });

const DoctorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Doctor name is required'],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, 'Doctor phone number is required'],
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
    },
    clinicId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Clinic',
      required: [true, 'Clinic ID is required'],
    },
    personalClinicId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Clinic',
    },
    isFreelance: {
      type: Boolean,
      default: false,
    },
    specialization: {
      type: String,
      required: [true, 'Specialization is required'],
      trim: true,
    },
    additionalSpecializations: [
      {
        type: String,
        trim: true,
      },
    ],
    qualifications: [QualificationSchema],
    experience: {
      type: Number,
      min: [0, 'Experience years cannot be negative'],
    },
    registrationNumber: {
      type: String,
      trim: true,
    },
    consultationFee: {
      type: Number,
      required: [true, 'Consultation fee is required'],
      min: [0, 'Consultation fee cannot be negative'],
    },
    followUpFee: {
      type: Number,
      min: [0, 'Follow-up fee cannot be negative'],
    },
    videoConsultFee: {
      type: Number,
      min: [0, 'Video consultation fee cannot be negative'],
    },
    instantConsultFee: {
      type: Number,
      min: [0, 'Instant consultation fee cannot be negative'],
    },
    profilePhoto: {
      url: String,
      publicId: String,
    },
    bio: {
      type: String,
      maxlength: [1000, 'Bio cannot exceed 1000 characters'],
    },
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Other'],
    },
    languages: [
      {
        type: String,
        trim: true,
      },
    ],
    awards: [AwardSchema],
    publications: [PublicationSchema],
    slotDuration: {
      type: Number,
      enum: [10, 15, 20, 30],
      default: 20,
    },
    workingDays: {
      monday: { type: ScheduleDaySchema, default: () => ({}) },
      tuesday: { type: ScheduleDaySchema, default: () => ({}) },
      wednesday: { type: ScheduleDaySchema, default: () => ({}) },
      thursday: { type: ScheduleDaySchema, default: () => ({}) },
      friday: { type: ScheduleDaySchema, default: () => ({}) },
      saturday: { type: ScheduleDaySchema, default: () => ({}) },
      sunday: { type: ScheduleDaySchema, default: () => ({}) },
    },
    leavesDates: [
      {
        type: Date,
      },
    ],
    onlineConsultAvailability: {
      monday: { type: ScheduleDaySchema, default: () => ({}) },
      tuesday: { type: ScheduleDaySchema, default: () => ({}) },
      wednesday: { type: ScheduleDaySchema, default: () => ({}) },
      thursday: { type: ScheduleDaySchema, default: () => ({}) },
      friday: { type: ScheduleDaySchema, default: () => ({}) },
      saturday: { type: ScheduleDaySchema, default: () => ({}) },
      sunday: { type: ScheduleDaySchema, default: () => ({}) },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isAvailableToday: {
      type: Boolean,
      default: true,
    },
    offersVideoConsult: {
      type: Boolean,
      default: false,
    },
    consultationModes: [
      {
        type: String,
        enum: ['inPerson', 'video'],
      },
    ],
    isOnlineForInstantConsult: {
      type: Boolean,
      default: false,
    },
    lastOnlineAt: {
      type: Date,
    },
    acceptanceRate: {
      type: Number,
      default: 100,
      min: 0,
      max: 100,
    },
    ratingOverall: {
      type: Number,
      default: 0,
    },
    ratingConsultation: {
      type: Number,
      default: 0,
    },
    ratingWaitTime: {
      type: Number,
      default: 0,
    },
    ratingFacility: {
      type: Number,
      default: 0,
    },
    ratingStaff: {
      type: Number,
      default: 0,
    },
    totalRating: {
      type: Number,
      default: 0,
    },
    reviewCount: {
      type: Number,
      default: 0,
    },
    patientCount: {
      type: Number,
      default: 0,
    },
    setupToken: {
      type: String,
      select: false,
    },
    setupTokenExpiry: {
      type: Date,
    },
    isSetupComplete: {
      type: Boolean,
      default: false,
    },
    portalEmail: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
      lowercase: true,
    },
    portalPasswordHash: {
      type: String,
      select: false,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes configuration
DoctorSchema.index({ clinicId: 1 });
DoctorSchema.index({ specialization: 1 });
DoctorSchema.index({ isActive: 1, isAvailableToday: 1 });
DoctorSchema.index({ isOnlineForInstantConsult: 1 });

const Doctor = mongoose.model('Doctor', DoctorSchema);

export default Doctor;
export { Doctor };
