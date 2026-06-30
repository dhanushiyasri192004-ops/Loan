/**
 * Fraud Detection Service
 * Analyzes applications for fraud signals and risk flags.
 */

/**
 * Detect potential fraud signals in a loan application
 */
const detectFraud = async ({ borrower, property, application, existingApplications }) => {
  const fraudFlags = [];
  let fraudScore = 0;

  // Check 1: Multiple applications in short time
  const recentApps = existingApplications.filter((app) => {
    const daysSince = (Date.now() - new Date(app.createdAt)) / (1000 * 60 * 60 * 24);
    return daysSince < 30;
  });
  if (recentApps.length >= 3) {
    fraudFlags.push('HIGH_FREQUENCY_APPLICATIONS');
    fraudScore += 25;
  }

  // Check 2: Same property used as collateral in multiple active applications
  const propertyCollateralCount = existingApplications.filter(
    (app) =>
      app.property?.toString() === property._id?.toString() &&
      !['rejected', 'closed', 'cancelled'].includes(app.status)
  ).length;
  if (propertyCollateralCount > 1) {
    fraudFlags.push('DUPLICATE_PROPERTY_COLLATERAL');
    fraudScore += 40;
  }

  // Check 3: Requested amount far exceeds property valuation
  if (property.aiValuation?.estimatedValue) {
    const ltv = application.requestedAmount / property.aiValuation.estimatedValue;
    if (ltv > 0.9) {
      fraudFlags.push('EXCESSIVE_LOAN_TO_VALUE');
      fraudScore += 20;
    }
  }

  // Check 4: Income vs requested amount anomaly
  if (borrower.annualIncome && application.requestedAmount > borrower.annualIncome * 10) {
    fraudFlags.push('INCOME_LOAN_RATIO_ANOMALY');
    fraudScore += 15;
  }

  // Check 5: Recently registered account with high loan request
  const accountAgeDays = (Date.now() - new Date(borrower.createdAt)) / (1000 * 60 * 60 * 24);
  if (accountAgeDays < 7 && application.requestedAmount > 1000000) {
    fraudFlags.push('NEW_ACCOUNT_HIGH_VALUE_REQUEST');
    fraudScore += 20;
  }

  const riskLevel =
    fraudScore >= 60 ? 'critical' : fraudScore >= 40 ? 'high' : fraudScore >= 20 ? 'medium' : 'low';

  return {
    fraudScore: Math.min(100, fraudScore),
    fraudFlags,
    riskLevel,
    requiresManualReview: fraudScore >= 20,
    autoBlock: fraudScore >= 60,
  };
};

module.exports = { detectFraud };
