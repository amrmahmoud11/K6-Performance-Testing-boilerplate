/**
 * Helper functions for K6 tests
 * These are reusable utilities to keep your tests clean and DRY
 */

import http from 'k6/http';
import { check, sleep as k6Sleep } from 'k6';

/**
 * Make a GET request and check the response
 * @param {string} url - The URL to request
 * @param {string} checkName - Name for the check (for reporting)
 * @param {number} expectedStatus - Expected HTTP status code (default: 200)
 * @returns {Object} The HTTP response object
 */
export function getRequest(url, checkName = 'GET', expectedStatus = 200) {
  const response = http.get(url);
  
  check(response, {
    [`${checkName}: status is ${expectedStatus}`]: (r) => r.status === expectedStatus,
    [`${checkName}: response time < 500ms`]: (r) => r.timings.duration < 500,
  });
  
  return response;
}

/**
 * Make a POST request with JSON body
 * @param {string} url - The URL to request
 * @param {Object} payload - JSON payload to send
 * @param {string} checkName - Name for the check (for reporting)
 * @returns {Object} The HTTP response object
 */
export function postRequest(url, payload, checkName = 'POST') {
  const response = http.post(url, JSON.stringify(payload), {
    headers: { 'Content-Type': 'application/json' },
  });
  
  check(response, {
    [`${checkName}: status is 201`]: (r) => r.status === 201 || r.status === 200,
    [`${checkName}: response time < 1000ms`]: (r) => r.timings.duration < 1000,
  });
  
  return response;
}

/**
 * Sleep for a given number of seconds
 * @param {number} seconds - Number of seconds to sleep
 */
export function sleep(seconds) {
  k6Sleep(seconds);
}
