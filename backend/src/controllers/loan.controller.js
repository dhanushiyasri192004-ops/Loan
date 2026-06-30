const LoanApplication = require('../models/LoanApplication');
const Property = require('../models/Property');
const Loan = require('../models/Loan');
const EMI = require('../models/EMI');
const Notification = require('../models/Notification');
const { fetchCibilScore, evaluateCibilScore } = require('../services/cibil.service');
const { estimatePropertyValue } = require('../services/property-valuation.service');
const { computeEligibility } = require('../services/ai-eligibility.service');
const { detectFraud } = require('../services/fraud-detection.service');
const { generateAmortizationSchedule } = require('../services/emi.service');

/**
 * @desc    Submit a new loan application
 * @route   POST /api/loans/apply
 * @access  Borrower
 */
const applyLoan = async (req, res) => {
  const { propertyId, requestedAmount, loanPurpose, loanTenureMonths } = req.body;
  const borrower = req.user;

  // Validate property ownership
  const property = await Property.findOne({ _id: propertyId, owner: borrower._id });
  if (!property) {
    return res.status(404).json({ success: false, message: 'Property not found or unauthorized.' });
  }

  if (property.verificationStatus !== 'verified') {
    return res.status(400).json({ success: false, message: 'Property must be verified before applying for a loan.' });
  }

  // Create initial application
  const application = await LoanApplication.create({
    borrower: borrower._id,
    property: propertyId,
    requestedAmount,
    loanPurpose,
    loanTenureMonths,
    status: 'submitted',
    timeline: [{ status: 'submitted', message: 'Application submitted by borrower.' }],
  });

  // Step 1: CIBIL Check
  application.status = 'cibil-check';
  let cibilData;
  try {
    cibilData = await fetchCibilScore(borrower.panNumber, borrower.dateOfBirth);
    application.cibilScore = cibilData.score;
    application.cibilCheckedAt = cibilData.fetchedAt;
    const cibilEval = evaluateCibilScore(cibilData.score);
    application.cibilStatus = cibilEval.eligible ? 'passed' : 'failed';
    application.timeline.push({ status: 'cibil-check', message: `CIBIL score: ${cibilData.score}` });

    if (!cibilEval.eligible) {
      application.status = 'rejected';
      application.rejectionReason = cibilEval.reason;
      application.rejectedAt = new Date();
      await application.save();
      await Notification.create({
        recipient: borrower._id,
        type: 'loan-rejected',
        title: 'Loan Application Rejected',
        message: cibilEval.reason,
        priority: 'high',
      });
      return res.status(200).json({
        success: true,
        autoRejected: true,
        message: 'Application auto-rejected due to CIBIL score.',
        application,
      });
    }
  } catch (err) {
    application.cibilStatus = 'pending';
  }

  // Step 2: AI Eligibility Assessment
  application.status = 'ai-assessment';
  const propertyVal = property.aiValuation?.estimatedValue;
  const eligibility = await computeEligibility({
    cibilScore: cibilData?.score || borrower.cibilScore,
    propertyValuation: propertyVal || requestedAmount * 1.5,
    requestedAmount,
    monthlyIncome: borrower.annualIncome ? borrower.annualIncome / 12 : null,
    loanTenureMonths,
  });

  // Step 3: Fraud Detection
  const existingApps = await LoanApplication.find({ borrower: borrower._id });
  const fraudResult = await detectFraud({ borrower, property, application, existingApplications: existingApps });

  application.aiAssessment = {
    riskScore: eligibility.riskScore + fraudResult.fraudScore * 0.3,
    riskCategory: eligibility.riskCategory,
    eligibilityScore: eligibility.eligibilityScore,
    maxEligibleAmount: eligibility.maxEligibleAmount,
    fraudRiskScore: fraudResult.fraudScore,
    fraudFlags: fraudResult.fraudFlags,
    assessedAt: new Date(),
    recommendation: fraudResult.autoBlock ? 'reject' : eligibility.recommendation,
  };

  application.status = 'property-verification';
  application.timeline.push({
    status: 'ai-assessment',
    message: `AI assessed. Eligibility Score: ${eligibility.eligibilityScore}. Recommendation: ${application.aiAssessment.recommendation}`,
  });

  await application.save();

  res.status(201).json({
    success: true,
    message: 'Loan application submitted successfully.',
    application,
    eligibility,
    fraudResult,
  });
};

/**
 * @desc    Get all loan applications (admin/staff)
 * @route   GET /api/loans
 * @access  Admin, Staff, Super Admin
 */
const getAllApplications = async (req, res) => {
  const { status, page = 1, limit = 20 } = req.query;
  const query = {};
  if (status) query.status = status;

  const applications = await LoanApplication.find(query)
    .populate('borrower', 'firstName lastName email phone cibilScore')
    .populate('property', 'title address aiValuation')
    .populate('assignedLender', 'firstName lastName')
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(parseInt(limit));

  const total = await LoanApplication.countDocuments(query);
  res.json({ success: true, applications, total, page: parseInt(page), pages: Math.ceil(total / limit) });
};

/**
 * @desc    Get borrower's own applications
 * @route   GET /api/loans/my
 * @access  Borrower
 */
const getMyApplications = async (req, res) => {
  const applications = await LoanApplication.find({ borrower: req.user._id })
    .populate('property', 'title address aiValuation')
    .sort({ createdAt: -1 });
  res.json({ success: true, applications });
};

/**
 * @desc    Approve a loan application
 * @route   PUT /api/loans/:id/approve
 * @access  Admin
 */
const approveLoan = async (req, res) => {
  const { approvedAmount, approvedInterestRate, approvedTenureMonths, lenderId } = req.body;
  const application = await LoanApplication.findById(req.params.id).populate('property');

  if (!application) return res.status(404).json({ success: false, message: 'Application not found.' });
  if (!['document-review', 'lender-review', 'property-verification'].includes(application.status)) {
    return res.status(400).json({ success: false, message: 'Application is not in an approvable state.' });
  }

  // Generate amortization
  const { emiAmount, totalPayable, totalInterest, schedule } = generateAmortizationSchedule(
    approvedAmount,
    approvedInterestRate,
    approvedTenureMonths,
    new Date()
  );

  // Update application
  application.status = 'approved';
  application.approvedAmount = approvedAmount;
  application.approvedInterestRate = approvedInterestRate;
  application.approvedTenureMonths = approvedTenureMonths;
  application.emiAmount = emiAmount;
  application.approvedBy = req.user._id;
  application.approvedAt = new Date();
  application.assignedLender = lenderId;
  application.timeline.push({ status: 'approved', message: `Approved by admin. Amount: ₹${approvedAmount.toLocaleString()}`, changedBy: req.user._id });
  await application.save();

  // Create Loan record
  const loan = await Loan.create({
    application: application._id,
    borrower: application.borrower,
    lender: lenderId,
    property: application.property._id,
    principalAmount: approvedAmount,
    interestRate: approvedInterestRate,
    tenureMonths: approvedTenureMonths,
    emiAmount,
    totalRepayableAmount: totalPayable,
    totalInterest,
    disbursedAmount: approvedAmount,
    outstandingPrincipal: approvedAmount,
    totalEMIs: approvedTenureMonths,
    pendingEMIs: approvedTenureMonths,
    disbursementDate: new Date(),
    firstEMIDate: schedule[0]?.dueDate,
    nextEMIDate: schedule[0]?.dueDate,
    maturityDate: schedule[schedule.length - 1]?.dueDate,
  });

  // Create EMI records
  const emiDocs = schedule.map((s) => ({
    ...s,
    loan: loan._id,
    borrower: application.borrower,
    totalDue: s.emiAmount,
  }));
  await EMI.insertMany(emiDocs);

  // Update application to disbursed
  application.status = 'disbursed';
  await application.save();

  await Notification.create({
    recipient: application.borrower,
    type: 'loan-approved',
    title: '🎉 Loan Approved!',
    message: `Congratulations! Your loan of ₹${approvedAmount.toLocaleString()} has been approved. EMI: ₹${emiAmount.toLocaleString()}/month.`,
    priority: 'high',
  });

  res.json({ success: true, message: 'Loan approved and disbursed.', application, loan });
};

/**
 * @desc    Reject a loan application
 * @route   PUT /api/loans/:id/reject
 * @access  Admin
 */
const rejectLoan = async (req, res) => {
  const { reason } = req.body;
  const application = await LoanApplication.findById(req.params.id);
  if (!application) return res.status(404).json({ success: false, message: 'Application not found.' });

  application.status = 'rejected';
  application.rejectionReason = reason;
  application.rejectedBy = req.user._id;
  application.rejectedAt = new Date();
  application.timeline.push({ status: 'rejected', message: `Rejected: ${reason}`, changedBy: req.user._id });
  await application.save();

  await Notification.create({
    recipient: application.borrower,
    type: 'loan-rejected',
    title: 'Loan Application Rejected',
    message: `Your loan application has been rejected. Reason: ${reason}`,
    priority: 'high',
  });

  res.json({ success: true, message: 'Loan rejected.', application });
};

/**
 * @desc    Get dashboard stats
 * @route   GET /api/loans/stats
 * @access  Admin, Super Admin, Staff
 */
const getLoanStats = async (req, res) => {
  const [total, approved, rejected, active, pending] = await Promise.all([
    LoanApplication.countDocuments(),
    LoanApplication.countDocuments({ status: { $in: ['approved', 'disbursed'] } }),
    LoanApplication.countDocuments({ status: 'rejected' }),
    Loan.countDocuments({ status: 'active' }),
    LoanApplication.countDocuments({ status: { $in: ['submitted', 'cibil-check', 'ai-assessment', 'property-verification', 'document-review', 'lender-review'] } }),
  ]);

  const totalDisbursed = await Loan.aggregate([{ $group: { _id: null, total: { $sum: '$disbursedAmount' } } }]);

  res.json({
    success: true,
    stats: {
      total,
      approved,
      rejected,
      active,
      pending,
      totalDisbursed: totalDisbursed[0]?.total || 0,
    },
  });
};

module.exports = {
  applyLoan,
  getAllApplications,
  getMyApplications,
  approveLoan,
  rejectLoan,
  getLoanStats,
  getMyActiveLoans: async (req, res) => {
    const loans = await Loan.find({ borrower: req.user._id })
      .populate('property', 'title address marketValue aiValuation')
      .sort({ createdAt: -1 });
    res.json({ success: true, loans });
  },
  getLoanEMIs: async (req, res) => {
    const loan = await Loan.findById(req.params.id);
    if (!loan) return res.status(404).json({ success: false, message: 'Loan not found.' });

    const isOwner = loan.borrower.toString() === req.user._id.toString();
    const isAdmin = ['super-admin', 'admin', 'staff'].includes(req.user.role);
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ success: false, message: 'Unauthorized access.' });
    }

    const emis = await EMI.find({ loan: req.params.id }).sort({ emiNumber: 1 });
    res.json({ success: true, emis });
  },
  payEMI: async (req, res) => {
    const { paymentMode = 'upi', paymentGatewayRef } = req.body;
    const Payment = require('../models/Payment');

    const emi = await EMI.findById(req.params.id);
    if (!emi) return res.status(404).json({ success: false, message: 'EMI record not found.' });

    if (emi.borrower.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Unauthorized. You cannot pay this EMI.' });
    }

    if (emi.status === 'paid') {
      return res.status(400).json({ success: false, message: 'This EMI has already been paid.' });
    }

    const payment = await Payment.create({
      loan: emi.loan,
      emi: emi._id,
      borrower: req.user._id,
      amount: emi.totalDue || emi.emiAmount,
      paymentMode,
      paymentGatewayRef,
      status: 'success',
      type: 'emi',
      processedAt: new Date(),
    });

    emi.status = 'paid';
    emi.paidAmount = payment.amount;
    emi.paidDate = new Date();
    emi.paymentReference = payment.transactionId;
    await emi.save();

    const loan = await Loan.findById(emi.loan);
    if (loan) {
      loan.totalPaid += payment.amount;
      loan.outstandingPrincipal = Math.max(0, loan.outstandingPrincipal - (emi.principalComponent || 0));
      loan.paidEMIs += 1;
      loan.pendingEMIs = Math.max(0, loan.pendingEMIs - 1);
      loan.lastPaymentDate = new Date();

      const nextPendingEMI = await EMI.findOne({ loan: loan._id, status: 'pending' }).sort({ emiNumber: 1 });
      loan.nextEMIDate = nextPendingEMI ? nextPendingEMI.dueDate : null;

      if (loan.pendingEMIs === 0) {
        loan.status = 'closed';
        loan.closedAt = new Date();
        loan.closureType = 'regular';
        loan.closureRemark = 'All EMIs settled successfully.';
      }

      await loan.save();
    }

    await Notification.create({
      recipient: req.user._id,
      type: 'emi-paid',
      title: 'Payment Successful!',
      message: `Payment of ₹${payment.amount.toLocaleString()} for EMI #${emi.emiNumber} was successful. Transaction ID: ${payment.transactionId}.`,
      priority: 'medium',
    });

    res.json({ success: true, message: 'EMI paid successfully.', payment, emi, loan });
  },
  getMyPayments: async (req, res) => {
    const Payment = require('../models/Payment');
    const payments = await Payment.find({ borrower: req.user._id })
      .populate('loan', 'loanNumber')
      .sort({ createdAt: -1 });
    res.json({ success: true, payments });
  }
};
