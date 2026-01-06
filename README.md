# K6 Performance Testing Boilerplate

A simple, beginner-friendly boilerplate for performance testing with K6.

## What is K6?

K6 is a modern load testing tool that lets you:
- Test how your application performs under load
- Simulate multiple concurrent users
- Verify that response times meet requirements
- Detect performance bottlenecks before they hit production

## Prerequisites

1. **Install K6**: 
   - Download from https://k6.io/open-source/ and run the installer
   - Or use your package manager (`choco install k6` on Windows, `apt install k6` on Linux)

2. **Verify installation**:
   ```bash
   k6 version
   ```

## Project Structure

```
k6-boilerplate/
├── src/
│   ├── tests/
│   │   ├── basic-test.js       # Simple GET request test
│   │   └── api-test.js         # More complex multi-user test
│   └── utils/
│       └── helpers.js          # Reusable helper functions
├── config/                      # For future config files
├── results/                     # Test results and reports
├── package.json
├── README.md
└── .gitignore
```

## Running Tests

### Basic Test (Recommended for first-time learning)
```bash
npm run test:smoke
```
- 1 virtual user
- 10 seconds duration
- Tests a public API endpoint
- Saves JSON report to: `results/smoke-test.json`

### Load Test
```bash
npm run test:load
```
- 10 virtual users
- 30 seconds duration
- Tests multiple API endpoints
- Saves JSON report to: `results/load-test.json`

### Stress Test
```bash
npm run test:stress
```
- 50 virtual users
- 60 seconds duration
- Real stress testing scenario
- Saves JSON report to: `results/stress-test.json`

### Run All Tests
```bash
npm run test:all
```
- Runs both basic and API tests sequentially
- Generates both JSON reports

### Manual Run with Custom Options
```bash
k6 run --vus 5 --duration 20s --out json=results/custom.json src/tests/basic-test.js
```
- `--vus`: Number of virtual users
- `--duration`: How long to run the test
- `--out json=`: Save detailed JSON report

## Test Reports

All tests automatically generate **JSON reports** in the `results/` directory. These reports contain:
- Detailed metrics for every request
- Response time statistics (min, max, avg, percentiles)
- Threshold pass/fail status
- Check results and pass rates
- Timestamps and execution data

**View your reports:**
1. Run a test: `npm run test:smoke`
2. Open the generated file: `results/smoke-test.json`
3. View in VS Code or any JSON viewer for detailed insights

**Example report files:**
- `results/smoke-test.json` - From `npm run test:smoke`
- `results/load-test.json` - From `npm run test:load`
- `results/stress-test.json` - From `npm run test:stress`

- **Virtual Users (VUs)**: Simulated concurrent users
- **Duration**: How long the test runs
- **Checks**: Pass/fail assertions (don't fail the test if they fail)
- **Thresholds**: Success criteria (fail the test if not met)
- **Stages**: Gradually ramp VUs up and down

## Test Files Explained

### basic-test.js
- Simplest possible test
- 1 virtual user
- Tests a single endpoint
- Good for learning and debugging

### api-test.js
- Tests multiple endpoints
- Simulates realistic user behavior with sleep/think time
- Uses POST requests (data creation)
- Demonstrates advanced features like `group()`

## Example Metrics in Output

```
http_reqs..................: 300   10/s
http_req_duration.........: avg=456ms p(95)=899ms p(99)=1200ms
http_req_failed...........: 0.00%
vus........................: 10
vus_max....................: 10
```

- **http_reqs**: Total number of requests
- **http_req_duration**: Response time statistics
- **http_req_failed**: Percentage of failed requests
- **vus**: Current virtual users

## Next Steps

1. ✅ Run `npm run test:smoke` - Try the basic test
2. Understand the metrics in the output
3. Modify `src/tests/basic-test.js` to test YOUR API
4. Replace the URL with your application's endpoint
5. Add more checks to verify your API responses
6. Experiment with higher VU counts and durations

## Testing Your Own API

Just replace the URL in the test files with your API endpoint.

## Tips for Beginners

1. **Start small**: Test with 1 VU first, then increase
2. **Monitor the API**: Watch your server logs while tests run
3. **Set realistic scenarios**: Think about actual user behavior
4. **Use checks liberally**: Verify response content, not just status codes
5. **Read the output**: K6 provides valuable insights about performance

## Common Issues

### "Cannot find module 'k6'"
K6 is a standalone tool, not an npm package. Just run `k6 run file.js`

### Getting 429 (Too Many Requests)
The test API might rate limit you. Try reducing VU count or increasing sleep time.

## Resources

- **Official K6 Docs**: https://k6.io/docs/
- **Scripting API**: https://k6.io/docs/javascript-api/
- **Examples**: https://k6.io/docs/examples/

## License

MIT
