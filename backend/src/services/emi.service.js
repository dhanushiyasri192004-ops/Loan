/**
 * EMI Service
 * Generates amortization schedule and EMI calculations.
 */

/**
 * Calculate EMI using reducing balance method
 * EMI = P * r * (1+r)^n / ((1+r)^n - 1)
 */
const calculateEMI = (principal, annualRate, tenureMonths) => {
  if (annualRate === 0) return principal / tenureMonths;
  const monthlyRate = annualRate / (12 * 100);
  const emi =
    (principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
    (Math.pow(1 + monthlyRate, tenureMonths) - 1);
  return Math.round(emi);
};

/**
 * Generate full amortization schedule
 */
const generateAmortizationSchedule = (principal, annualRate, tenureMonths, startDate) => {
  const emiAmount = calculateEMI(principal, annualRate, tenureMonths);
  const monthlyRate = annualRate / (12 * 100);
  const schedule = [];

  let balance = principal;
  let currentDate = new Date(startDate);

  for (let i = 1; i <= tenureMonths; i++) {
    const interestComponent = Math.round(balance * monthlyRate);
    const principalComponent = emiAmount - interestComponent;
    balance = Math.max(0, balance - principalComponent);

    // Next due date
    currentDate = new Date(currentDate);
    currentDate.setMonth(currentDate.getMonth() + 1);

    schedule.push({
      emiNumber: i,
      dueDate: new Date(currentDate),
      emiAmount,
      principalComponent,
      interestComponent,
      totalDue: emiAmount,
      penalty: 0,
      balance: Math.round(balance),
      status: 'pending',
    });
  }

  const totalPayable = emiAmount * tenureMonths;
  const totalInterest = totalPayable - principal;

  return {
    emiAmount,
    totalPayable,
    totalInterest,
    schedule,
  };
};

/**
 * Calculate penalty for overdue EMI
 * @param {number} emiAmount - The EMI amount
 * @param {number} daysOverdue - Number of days overdue
 * @param {number} penaltyRate - Annual penalty rate (default 2%)
 */
const calculatePenalty = (emiAmount, daysOverdue, penaltyRate = 2) => {
  const dailyRate = penaltyRate / (365 * 100);
  return Math.round(emiAmount * dailyRate * daysOverdue);
};

module.exports = { calculateEMI, generateAmortizationSchedule, calculatePenalty };
