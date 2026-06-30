const mongoose = require('mongoose');

const loanApplicationSchema = new mongoose.Schema(
  {
    applicationNumber: { type: String, unique: true },
    borrower: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    property: { type: mongoose.Schema.Types.ObjectId, ref: 'Property', required: true },
    assignedLender: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    assignedStaff: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },

    // Loan request details
    requestedAmount: { type: Number, required: true },
    loanPurpose: {
      type: String,
      enum: ['home-purchase', 'home-renovation', 'business', 'medical', 'education', 'personal', 'other'],
      required: true,
    },
    loanTenureMonths: { type: Number, required: true },

    // AI Assessment
    aiAssessment: {
      riskScore: { type: Number, min: 0, max: 100 }, // 0=low risk, 100=high risk
      riskCategory: { type: String, enum: ['low', 'medium', 'high', 'very-high'] },
      eligibilityScore: { type: Number },
      maxEligibleAmount: { type: Number },
      fraudRiskScore: { type: Number },
      fraudFlags: [String],
      assessedAt: { type: Date },
      recommendation: { type: String, enum: ['approve', 'reject', 'manual-review'] },
    },

    // CIBIL Details
    cibilScore: { type: Number },
    cibilStatus: { type: String, enum: ['passed', 'failed', 'pending'], default: 'pending' },
    cibilCheckedAt: { type: Date },

    // Property Valuation
    propertyValuation: {
      estimatedValue: { type: Number },
      ltvRatio: { type: Number }, // e.g., 0.70
      maxLoanBasedOnProperty: { type: Number },
      valuedAt: { type: Date },
    },

    // Approved terms
    approvedAmount: { type: Number },
    approvedInterestRate: { type: Number },
    approvedTenureMonths: { type: Number },
    emiAmount: { type: Number },

    // Status & workflow
    status: {
      type: String,
      enum: [
        'draft',
        'submitted',
        'cibil-check',
        'ai-assessment',
        'property-verification',
        'document-review',
        'lender-review',
        'approved',
        'rejected',
        'disbursed',
        'active',
        'closed',
        'cancelled',
      ],
      default: 'draft',
    },
    rejectionReason: { type: String },
    rejectedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    rejectedAt: { type: Date },
    approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    approvedAt: { type: Date },
    disbursedAt: { type: Date },

    // Documents
    documents: [
      {
        documentType: {
          type: String,
          enum: ['income-proof', 'identity-proof', 'address-proof', 'bank-statement', 'itr', 'other'],
        },
        fileName: String,
        filePath: String,
        status: { type: String, enum: ['pending', 'verified', 'rejected'], default: 'pending' },
        uploadedAt: { type: Date, default: Date.now },
      },
    ],

    // Timeline
    timeline: [
      {
        status: String,
        message: String,
        changedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        changedAt: { type: Date, default: Date.now },
      },
    ],

    notes: { type: String },
  },
  { timestamps: true }
);

// Auto-generate application number
loanApplicationSchema.pre('save', async function (next) {
  if (!this.applicationNumber) {
    const count = await this.constructor.countDocuments();
    this.applicationNumber = `LBA${String(count + 1).padStart(6, '0')}`;
  }
  next();
});

const LoanApplication = mongoose.model('LoanApplication', loanApplicationSchema);
module.exports = LoanApplication;
