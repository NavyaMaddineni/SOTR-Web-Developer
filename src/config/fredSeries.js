// Map of indicators -> county/MSA -> FRED series ID
// Using actual FRED series IDs for Tampa and Miami MSA employment
export default {
  employment: {
  Tampa: 'TAMP312NA',  // All Employees: Total Nonfarm in Tampa-St. Petersburg-Clearwater, FL (MSA) - monthly
  Miami: 'MIAM112NA'   // All Employees: Total Nonfarm in Miami-Fort Lauderdale-West Palm Beach, FL (MSA) - monthly
  },
  housing: {
    Tampa: 'TPXRNSA',   // S&P CoreLogic Case-Shiller FL-Tampa Home Price Index (NSA)
    Miami: 'MIXRHTNSA'  // Home Price Index (High Tier) for Miami, Florida (NSA)
  },
  health: {
    Tampa: 'TAMP312EDUH', // All Employees: Education and Health Services: Private Education and Health Services in Tampa (MSA) - Seasonally Adjusted
    Miami: 'MIAM112EDUH'  // All Employees: Education and Health Services: Private Education and Health Services in Miami (MSA) - Seasonally Adjusted
  }
}
