/**
 * BASIC K6 TEST
 * 
 * This is a simple example to get started with K6.
 * It tests a public API endpoint using helper functions.
 * 
 * Run with: k6 run --vus 1 --duration 10s src/tests/basic-test.js
 * VUs = Virtual Users (concurrent users)
 * Duration = how long the test runs
 */

import { getRequest, sleep } from '../utils/helpers.js';
import { config } from '../utils/config.js';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/latest/dist/bundle.js'

// Define test options/thresholds
export const options = {
  vus: 1,                    // 1 virtual user
  duration: '10s',           // Run for 10 seconds
  thresholds: {
    http_req_duration: ['p(95)<500'],  // 95% of requests must complete within 500ms
  },
};

export default function () {
  // Make a GET request using the helper function
  getRequest(`${config.baseUrl}/get`, 'HTTP GET Request');

  // Wait 1 second before the next request
  sleep(1);
}

export function handleSummary(data) {
  return {
    'results/summary-basic-test.html': htmlReport(data),
  }
}
