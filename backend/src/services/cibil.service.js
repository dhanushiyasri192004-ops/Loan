/**
 * CIBIL Score Service
 * Simulates CIBIL bureau API integration.
 * In production, replace with actual TransUnion CIBIL API credentials.
 */

const CIBIL_MIN_SCORE = parseInt(process.env.CIBIL_MIN_SCORE) || 650;
const CIBIL_EXCELLENT_SCORE = parseInt(process.env.CIBIL_EXCELLENT_SCORE) || 750;

/**
 * Simulate CIBIL score fetch from bureau.
 * In production, use: https://developer.cibil.com/apis
 */
const fetchCibilScore = async (panNumber, dateOfBirth) => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Simulate score generation based on PAN hash (for demo)
  const hash = panNumber
    .split('')
    .reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const score = 550 + (hash % 350); // Range: 550 - 900 for demo

  return {
    score: Math.min(900, Math.max(300, score)),
    reportId: `CIBIL_RPT_${Date.now()}`,
    fetchedAt: new Date(),
    bureau: 'TransUnion CIBIL',
  };
};

/**
 * Evaluate CIBIL score eligibility.
 * Returns pass/fail with reason and loan modifier coefficient.
 */
const evaluateCibilScore = (score) => {
  if (score < CIBIL_MIN_SCORE) {
    return {
      status: 'failed',
      eligible: false,
      reason: `CIBIL score ${score} is below the minimum required threshold of ${CIBIL_MIN_SCORE}. Application will be automatically rejected.`,
      loanModifier: 0,
      riskCategory: 'very-high',
    };
  }

  if (score >= CIBIL_EXCELLENT_SCORE) {
    return {
      status: 'passed',
      eligible: true,
      reason: `Excellent CIBIL score of ${score}. Full LTV ratio applicable.`,
      loanModifier: 1.0,
      riskCategory: 'low',
    };
  }

  if (score >= 700) {
    return {
      status: 'passed',
      eligible: true,
      reason: `Good CIBIL score of ${score}. Standard LTV ratio applicable.`,
      loanModifier: 0.9,
      riskCategory: 'medium',
    };
  }

  return {
    status: 'passed',
    eligible: true,
    reason: `Average CIBIL score of ${score}. Reduced LTV ratio applicable.`,
    loanModifier: 0.75,
    riskCategory: 'high',
  };
};

/**
 * Get CIBIL score tier label
 */
const getCibilTier = (score) => {
  if (score >= 800) return { tier: 'Excellent', color: '#10B981' };
  if (score >= 750) return { tier: 'Very Good', color: '#22C55E' };
  if (score >= 700) return { tier: 'Good', color: '#84CC16' };
  if (score >= 650) return { tier: 'Fair', color: '#F59E0B' };
  if (score >= 600) return { tier: 'Poor', color: '#F97316' };
  return { tier: 'Very Poor', color: '#EF4444' };
};

module.exports = { fetchCibilScore, evaluateCibilScore, getCibilTier, CIBIL_MIN_SCORE };
