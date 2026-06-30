const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema(
  {
    transactionId: { type: String, unique: true },
    loan: { type: mongoose.Schema.Types.ObjectId, ref: 'Loan' },
    emi: { type: mongoose.Schema.Types.ObjectId, ref: 'EMI' },
    borrower: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    amount: { type: Number, required: true },
    paymentMode: {
      type: String,
      enum: ['upi', 'netbanking', 'card', 'neft', 'rtgs', 'cash', 'cheque'],
      required: true,
    },
    paymentGatewayRef: { type: String },
    status: {
      type: String,
      enum: ['pending', 'success', 'failed', 'refunded'],
      default: 'pending',
    },
    type: {
      type: String,
      enum: ['emi', 'prepayment', 'penalty', 'processing-fee', 'other'],
      default: 'emi',
    },
    notes: { type: String },
    processedAt: { type: Date },
  },
  { timestamps: true }
);

paymentSchema.pre('save', async function (next) {
  if (!this.transactionId) {
    this.transactionId = `TXN${Date.now()}${Math.random().toString(36).substr(2, 5).toUpperCase()}`;
  }
  next();
});

const Payment = mongoose.model('Payment', paymentSchema);
module.exports = Payment;
