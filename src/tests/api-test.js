/**
 * API LOAD TEST
 * 
 * This test simulates multiple users making requests to an API.
 * It demonstrates more advanced K6 features like:
 * - Using helper functions for cleaner code
 * - Multiple request types (GET, POST)
 * - Parameterization
 * - Grouping related requests
 * 
 * Run with: k6 run --vus 10 --duration 30s src/tests/api-test.js
 */

import { group } from 'k6';
import { getRequest, postRequest, sleep } from '../utils/helpers.js';
import { config } from '../utils/config.js';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/latest/dist/bundle.js'

export const options = {
  vus: 10,                   // 10 virtual users (used as ramp-up starting point)
  stages: [
    { duration: '5s', target: 10 },   // Ramp up to 10 VUs over 5 seconds
    { duration: '20s', target: 10 },  // Stay at 10 VUs for 20 seconds
    { duration: '5s', target: 0 },    // Ramp down to 0 VUs over 5 seconds
  ],
  thresholds: {
    http_req_duration: ['p(95)<1000', 'p(99)<2000'],  // 95% < 1s, 99% < 2s
  },
};

export default function () {
  group('GET Requests', function () {
    // Test basic GET request
    getRequest(`${config.baseUrl}/get`, 'HTTP GET Request');
    sleep(0.5);

    // Test GET request with simulated delay
    getRequest(`${config.baseUrl}/delay/1`, 'GET with Delay');
  });

  sleep(1);

  group('POST Requests', function () {
    // Test POST request with JSON payload
    const testPayload = {
      title: 'Performance Test',
      body: 'This is a test request created by K6',
      user: 'k6-tester',
    };

    postRequest(
      `${config.baseUrl}/post`,
      testPayload,
      'HTTP POST Request'
    );
  });

  sleep(1);
}

export function handleSummary(data) {
  return {
    'results/summary-api-test.html': htmlReport(data),
  }
}
