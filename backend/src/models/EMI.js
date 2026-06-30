const mongoose = require('mongoose');

const emiSchema = new mongoose.Schema(
  {
    loan: { type: mongoose.Schema.Types.ObjectId, ref: 'Loan', required: true },
    borrower: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    emiNumber: { type: Number, required: true },
    dueDate: { type: Date, required: true },
    emiAmount: { type: Number, required: true },
    principalComponent: { type: Number },
    interestComponent: { type: Number },
    penalty: { type: Number, default: 0 },
    totalDue: { type: Number },
    paidAmount: { type: Number, default: 0 },
    paidDate: { type: Date },
    status: {
      type: String,
      enum: ['pending', 'paid', 'partial', 'overdue', 'waived'],
      default: 'pending',
    },
    paymentReference: { type: String },
    daysOverdue: { type: Number, default: 0 },
    reminderSent: { type: Boolean, default: false },
    reminderSentAt: { type: Date },
  },
  { timestamps: true }
);

// Compute days overdue on fetch
emiSchema.virtual('computedDaysOverdue').get(function () {
  if (this.status === 'pending' && this.dueDate < new Date()) {
    return Math.floor((new Date() - this.dueDate) / (1000 * 60 * 60 * 24));
  }
  return 0;
});

const EMI = mongoose.model('EMI', emiSchema);
module.exports = EMI;
