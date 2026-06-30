/**
 * AI Eligibility Service
 * Combines CIBIL score, property valuation, income, and risk signals
 * to compute loan eligibility.
 */

const { evaluateCibilScore } = require('./cibil.service');
const { calculateMaxLoan } = require('./property-valuation.service');

const MAX_LTV_RATIO = parseFloat(process.env.MAX_LTV_RATIO) || 0.7;

/**
 * Calculate FOIR (Fixed Obligation to Income Ratio)
 * FOIR should not exceed 50-60% for eligibility
 */
const calculateFOIR = (monthlyIncome, existingEMIs, proposedEMI) => {
  if (!monthlyIncome) return 0.5;
  return (existingEMIs + proposedEMI) / monthlyIncome;
};

/**
 * Compute overall loan eligibility
 */
const computeEligibility = async ({
  cibilScore,
  propertyValuation,
  requestedAmount,
  monthlyIncome,
  existingEMIs = 0,
  loanTenureMonths,
  interestRate = 12,
}) => {
  // Step 1: CIBIL evaluation
  const cibilResult = evaluateCibilScore(cibilScore);
  if (!cibilResult.eligible) {
    return {
      eligible: false,
      autoReject: true,
      reason: cibilResult.reason,
      riskCategory: cibilResult.riskCategory,
      riskScore: 90,
      maxEligibleAmount: 0,
      eligibilityScore: 0,
      details: { cibil: cibilResult },
    };
  }

  // Step 2: Property-based max loan
  const propertyMaxLoan = calculateMaxLoan(propertyValuation, MAX_LTV_RATIO * cibilResult.loanModifier);

  // Step 3: Income-based eligibility (EMI should not exceed 50% of income)
  const monthlyRate = interestRate / (12 * 100);
  const emi = requestedAmount * (monthlyRate * Math.pow(1 + monthlyRate, loanTenureMonths)) /
    (Math.pow(1 + monthlyRate, loanTenureMonths) - 1);
  const foir = calculateFOIR(monthlyIncome, existingEMIs, emi);
  const foirEligible = foir <= 0.6;

  // Step 4: Max eligible amount
  const maxByIncome = monthlyIncome
    ? Math.round(((monthlyIncome * 0.5 - existingEMIs) * (Math.pow(1 + monthlyRate, loanTenureMonths) - 1)) /
        (monthlyRate * Math.pow(1 + monthlyRate, loanTenureMonths)))
    : requestedAmount;

  const maxEligibleAmount = Math.min(propertyMaxLoan, maxByIncome, requestedAmount);

  // Step 5: Risk score (0-100, lower is better)
  let riskScore = 0;
  if (cibilScore < 700) riskScore += 20;
  if (cibilScore < 650) riskScore += 30;
  if (foir > 0.5) riskScore += 20;
  if (foir > 0.6) riskScore += 20;
  if (requestedAmount > propertyMaxLoan) riskScore += 15;
  riskScore = Math.min(100, riskScore);

  // Step 6: Overall eligibility score (higher is better)
  const cibilComponent = ((cibilScore - 300) / 600) * 40;
  const foirComponent = foirEligible ? 30 : 10;
  const ltvComponent = (maxEligibleAmount / requestedAmount) * 30;
  const eligibilityScore = Math.round(Math.min(100, cibilComponent + foirComponent + ltvComponent));

  const recommendation = eligibilityScore >= 70 ? 'approve' : eligibilityScore >= 50 ? 'manual-review' : 'reject';

  return {
    eligible: maxEligibleAmount > 0 && foirEligible,
    autoReject: false,
    maxEligibleAmount,
    propertyMaxLoan,
    incomeBasedMax: maxByIncome,
    riskScore,
    riskCategory: cibilResult.riskCategory,
    eligibilityScore,
    recommendation,
    foir: Math.round(foir * 100),
    details: {
      cibil: cibilResult,
      foirEligible,
      propertyLTV: Math.round(MAX_LTV_RATIO * cibilResult.loanModifier * 100),
    },
  };
};

module.exports = { computeEligibility };
