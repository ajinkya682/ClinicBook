import mongoose from 'mongoose';

const MedicineSchema = new mongoose.Schema({
  medicineName: {
    type: String,
    required: [true, 'Medicine name is required'],
    trim: true,
  },
  dosage: {
    type: String, // e.g. "500mg" or "1 puff"
    trim: true,
  },
  frequency: {
    type: String,
    enum: [
      'oncedaily', 
      'twicedaily', 
      'thriceDaily', 
      'fourTimesDaily', 
      'asNeeded', 
      'beforeMeals', 
      'afterMeals', 
      'bedtime'
    ],
    required: true,
  },
  duration: {
    type: String, // e.g. "5 days"
    trim: true,
  },
  instructions: {
    type: String, // e.g. "Avoid milk"
    trim: true,
  },
}, { _id: false });

const PrescriptionSchema = new mongoose.Schema(
  {
    appointmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Appointment',
      required: [true, 'Appointment ID is required'],
      unique: true,
    },
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Doctor',
      required: [true, 'Doctor ID is required'],
    },
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Patient ID is required'],
    },
    clinicId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Clinic',
      required: [true, 'Clinic ID is required'],
    },
    chiefComplaint: {
      type: String,
      trim: true,
    },
    diagnosis: {
      type: String,
      trim: true,
    },
    medicines: [MedicineSchema],
    labTestsRecommended: [
      {
        type: String,
        trim: true,
      },
    ],
    imagingRecommended: [
      {
        type: String,
        trim: true,
      },
    ],
    dietInstructions: {
      type: String,
      trim: true,
    },
    activityRestrictions: {
      type: String,
      trim: true,
    },
    followUpDate: {
      type: Date,
    },
    followUpInstructions: {
      type: String,
      trim: true,
    },
    doctorNotes: {
      type: String,
      select: false, // Private and should never be sent to patients
    },
    issuedAt: {
      type: Date,
      default: Date.now,
    },
    pdfUrl: {
      type: String,
    },
    pdfPublicId: {
      type: String,
    },
    digitalSignatureUrl: {
      type: String,
    },
    isSharedWithPatient: {
      type: Boolean,
      default: false,
    },
    uploadedFile: {
      url: String,
      publicId: String,
      isScanned: {
        type: Boolean,
        default: false,
      },
    },
  },
  {
    timestamps: true,
  }
);

// Indexes configuration
PrescriptionSchema.index({ patientId: 1 });
PrescriptionSchema.index({ doctorId: 1 });
PrescriptionSchema.index({ appointmentId: 1 }, { unique: true });

const Prescription = mongoose.model('Prescription', PrescriptionSchema);

export default Prescription;
export { Prescription };
