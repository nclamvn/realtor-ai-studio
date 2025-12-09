/**
 * AI Advisor Service
 * Frontend service for AI Real Estate Advisor API
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

/**
 * Analyze pricing for a property
 * @param {Object} property - Property input data
 * @returns {Promise<Object>} Pricing analysis
 */
export async function analyzePricing(property) {
  const response = await fetch(`${API_BASE_URL}/api/advisor/pricing`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ property }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Phân tích giá thất bại');
  }

  const data = await response.json();
  return data.data;
}

/**
 * Analyze buyer persona for a property
 * @param {Object} property - Property input data
 * @returns {Promise<Object>} Buyer persona analysis
 */
export async function analyzeBuyerPersona(property) {
  const response = await fetch(`${API_BASE_URL}/api/advisor/buyer`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ property }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Phân tích khách hàng thất bại');
  }

  const data = await response.json();
  return data.data;
}

/**
 * Analyze market strategy for a property
 * @param {Object} property - Property input data
 * @returns {Promise<Object>} Market strategy analysis
 */
export async function analyzeMarketStrategy(property) {
  const response = await fetch(`${API_BASE_URL}/api/advisor/strategy`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ property }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Phân tích chiến lược thất bại');
  }

  const data = await response.json();
  return data.data;
}

/**
 * Generate marketing content for a property
 * @param {Object} property - Property input data
 * @returns {Promise<Object>} Marketing content
 */
export async function generateMarketingContent(property) {
  const response = await fetch(`${API_BASE_URL}/api/advisor/marketing`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ property }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Tạo nội dung marketing thất bại');
  }

  const data = await response.json();
  return data.data;
}

/**
 * Generate full AI Advisor report (all 4 modules)
 * @param {Object} property - Property input data
 * @returns {Promise<Object>} Full advisor report
 */
export async function generateFullAdvisorReport(property) {
  const response = await fetch(`${API_BASE_URL}/api/advisor/full`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ property }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Tạo báo cáo AI Advisor thất bại');
  }

  const data = await response.json();
  return data.data;
}
