// Currency conversion utilities

/**
 * Convert USD price to INR
 */
export const convertUSDToINR = (usdPrice: number): number => {
  const conversionRate = Number(import.meta.env.VITE_USD_TO_INR_RATE) || 83;
  return Math.round(usdPrice * conversionRate);
};

/**
 * Format price in INR
 */
export const formatINR = (price: number): string => {
  return `₹${price.toLocaleString('en-IN')}`;
};

/**
 * Format price with conversion from USD to INR
 */
export const formatPriceINR = (usdPrice: number): string => {
  const inrPrice = convertUSDToINR(usdPrice);
  return formatINR(inrPrice);
};

/**
 * Get currency symbol
 */
export const getCurrencySymbol = (): string => {
  return '₹';
};

/**
 * Get currency code
 */
export const getCurrencyCode = (): string => {
  return import.meta.env.VITE_CURRENCY || 'INR';
};
