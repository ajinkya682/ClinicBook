import mongoose from 'mongoose';

const InvoiceSchema = new mongoose.Schema(
  {
    subscriptionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subscription',
    },
    clinicOwnerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ClinicOwner',
    },
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    amount: {
      type: Number,
      required: [true, 'Base amount is required'],
      min: 0,
    },
    gstAmount: {
      type: Number,
      required: [true, 'GST amount is required'],
      min: 0,
    },
    totalAmount: {
      type: Number,
      required: [true, 'Total amount is required'],
      min: 0,
    },
    razorpayPaymentId: {
      type: String,
      trim: true,
    },
    invoiceNumber: {
      type: String,
      required: [true, 'Invoice number is required'],
      unique: true,
      trim: true,
    },
    period: {
      start: {
        type: Date,
      },
      end: {
        type: Date,
      },
    },
    pdfUrl: {
      type: String,
    },
    issuedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes configuration
InvoiceSchema.index({ invoiceNumber: 1 }, { unique: true });

const Invoice = mongoose.model('Invoice', InvoiceSchema);

export default Invoice;
export { Invoice };
