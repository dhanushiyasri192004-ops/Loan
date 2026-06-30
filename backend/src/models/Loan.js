const mongoose = require('mongoose');

const loanSchema = new mongoose.Schema(
  {
    loanNumber: { type: String, unique: true },
    application: { type: mongoose.Schema.Types.ObjectId, ref: 'LoanApplication', required: true },
    borrower: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    lender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    property: { type: mongoose.Schema.Types.ObjectId, ref: 'Property', required: true },

    // Loan financials
    principalAmount: { type: Number, required: true },
    interestRate: { type: Number, required: true }, // Annual %
    tenureMonths: { type: Number, required: true },
    emiAmount: { type: Number, required: true },
    totalRepayableAmount: { type: Number },
    totalInterest: { type: Number },

    // Balances
    disbursedAmount: { type: Number },
    outstandingPrincipal: { type: Number },
    outstandingInterest: { type: Number },
    totalPaid: { type: Number, default: 0 },
    totalPenalty: { type: Number, default: 0 },

    // EMI tracking
    totalEMIs: { type: Number },
    paidEMIs: { type: Number, default: 0 },
    pendingEMIs: { type: Number },
    nextEMIDate: { type: Date },
    lastPaymentDate: { type: Date },

    // Dates
    disbursementDate: { type: Date },
    firstEMIDate: { type: Date },
    maturityDate: { type: Date },

    status: {
      type: String,
      enum: ['active', 'closed', 'defaulted', 'npa', 'foreclosed'],
      default: 'active',
    },
    closedAt: { type: Date },
    closureType: { type: String, enum: ['regular', 'prepayment', 'foreclosure'] },
    closureRemark: { type: String },
  },
  { timestamps: true }
);

loanSchema.pre('save', async function (next) {
  if (!this.loanNumber) {
    const count = await this.constructor.countDocuments();
    this.loanNumber = `LBL${String(count + 1).padStart(6, '0')}`;
  }
  next();
});

const Loan = mongoose.model('Loan', loanSchema);
module.exports = Loan;
