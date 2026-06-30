/**
 * Property Valuation Service
 * AI-powered property valuation engine.
 * Uses location, type, size, age, and market factors.
 */

const PROPERTY_BASE_RATES = {
  residential: { sqft: 4500, sqm: 48438, acres: 1960200 },
  commercial: { sqft: 8000, sqm: 86111, acres: 3484800 },
  industrial: { sqft: 3200, sqm: 34444, acres: 1393920 },
  agricultural: { sqft: 500, sqm: 5380, acres: 218000 },
  plot: { sqft: 3000, sqm: 32292, acres: 1306800 },
};

const CITY_MULTIPLIERS = {
  Mumbai: 3.5,
  Delhi: 3.2,
  Bangalore: 2.8,
  Hyderabad: 2.3,
  Chennai: 2.1,
  Pune: 2.0,
  Kolkata: 1.7,
  Ahmedabad: 1.6,
  Jaipur: 1.4,
  Surat: 1.4,
  default: 1.0,
};

/**
 * Estimate property value using AI rules engine.
 */
const estimatePropertyValue = async (property) => {
  await new Promise((r) => setTimeout(r, 800)); // Simulate processing time

  const { propertyType, area, address, yearBuilt } = property;

  // Base rate per area unit
  const baseRates = PROPERTY_BASE_RATES[propertyType] || PROPERTY_BASE_RATES.residential;
  const ratePerUnit = baseRates[area.unit] || baseRates.sqft;

  // Location score
  const cityMultiplier = CITY_MULTIPLIERS[address?.city] || CITY_MULTIPLIERS.default;

  // Age depreciation (max 30% depreciation over 50+ years)
  const age = yearBuilt ? new Date().getFullYear() - yearBuilt : 10;
  const ageDepreciation = Math.min(0.3, age * 0.006);

  // Calculate scores for report
  const locationScore = Math.min(100, Math.round(cityMultiplier * 25));
  const marketTrendScore = Math.round(65 + Math.random() * 20); // Simulated
  const conditionScore = Math.round(100 - ageDepreciation * 100);
  const infrastructureScore = Math.round(60 + Math.random() * 30); // Simulated

  // Final value calculation
  const baseValue = ratePerUnit * area.value;
  const locationAdjusted = baseValue * cityMultiplier;
  const ageAdjusted = locationAdjusted * (1 - ageDepreciation);
  const marketAdjusted = ageAdjusted * (1 + (marketTrendScore - 70) / 200);

  const estimatedValue = Math.round(marketAdjusted);
  const confidence = Math.round(
    (locationScore + marketTrendScore + conditionScore + infrastructureScore) / 4
  );

  return {
    estimatedValue,
    valuationDate: new Date(),
    confidence,
    factors: {
      locationScore,
      marketTrendScore,
      conditionScore,
      infrastructureScore,
    },
    breakdown: {
      baseValue: Math.round(baseValue),
      locationAdjusted: Math.round(locationAdjusted),
      ageDepreciationPercent: Math.round(ageDepreciation * 100),
      finalValue: estimatedValue,
    },
    currency: 'INR',
  };
};

/**
 * Calculate max loan based on property valuation and LTV
 */
const calculateMaxLoan = (propertyValue, ltvRatio = 0.7) => {
  return Math.round(propertyValue * ltvRatio);
};

module.exports = { estimatePropertyValue, calculateMaxLoan };
