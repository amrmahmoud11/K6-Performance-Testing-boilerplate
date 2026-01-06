/**
 * Configuration helper for K6 tests
 * Reads environment variables and provides defaults
 */

export const config = {
  // Get BASE_URL from environment, default to httpbin.org
  baseUrl: __ENV.BASE_URL || 'https://httpbin.org',
};

export default config;
