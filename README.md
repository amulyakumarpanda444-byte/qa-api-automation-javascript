# QA API Automation Assessment - JavaScript

This project contains API tests for the Restful Booker application. The tests are written in JavaScript and use Jest to check the API responses.

## Tools used

- JavaScript
- Node.js 18 or later
- Jest
- Node.js built-in `fetch` for API requests

## Project setup

1. Install Node.js 18 or later.
2. Open a terminal in the project folder.
3. Run:

```bash
npm install
```

## Run the tests

Run all tests:

```bash
npm test
```

Run the tests with detailed output:

```bash
npm run test:verbose
```

## Project structure

```text
qa_api_assessment_javascript/
├── src/
│   ├── apiClient.js
│   └── testData.js
├── tests/
│   ├── auth.test.js
│   ├── booking.test.js
│   ├── priceCalculation.test.js
│   └── placeholderPrice.test.js
├── jest.config.js
├── package.json
└── README.md
```

## Test cases covered

### 1. Authentication

- Send valid login details to `POST /auth`.
- Check that the response contains a token.
- Try to update a booking without a token.
- Check that the API rejects the update with status code `403`.

### 2. Create a booking and read it back

- Create a new booking using `POST /booking`.
- Get the booking using the ID returned by the API.
- Check the first name, last name, total price, deposit status, check-in date, check-out date, and additional needs.
- Check that `totalprice` is a number and `depositpaid` is a boolean.

### 3. Check the booking price calculation

- Calculate the number of nights between the check-in and check-out dates.
- Multiply the nightly rate by the number of nights.
- Check the calculated amount against the price returned by the API.
- The decimal example used in this test is `89.95 x 4 = 359.80`.

### 4. Check placeholder prices

- Create a booking with a price of `9999`.
- Check that the test identifies `9999` as a placeholder value.
- Check that a normal price is not marked as a placeholder.

For this assessment, `9999` is treated as a placeholder based on the stated test requirement. This is a check in the test code; it does not mean the API itself rejects that value.

## Authentication

The API returns a token after a successful login. The client sends the token in the cookie header when making an authenticated request:

```http
Cookie: token=<token>
```

## Test data

Each test creates the booking it needs. The tests do not depend on a booking created by another test, and they do not use fixed booking IDs.

The API used for this assessment is a public test service. It may sometimes be slow, unavailable, or reset its data. If a test fails because the service cannot be reached, check the service and run the test again.

## Test execution results and API finding

During testing, two test cases initially failed when the booking price contained decimal values. In both cases, the API returned a whole number instead of the decimal value sent or expected.

### Finding 1: Booking create and read

- Price sent in the booking request: `1250.75`
- Expected price when reading the booking: `1250.75`
- Actual price returned by the API: `1250`
- Result: The test initially failed because the decimal part `.75` was missing.

### Finding 2: Booking price calculation

- Nightly rate: `89.95`
- Number of nights: `4`
- Expected total: `89.95 x 4 = 359.80`
- Actual total returned by the API: `359`
- Result: The test still fails because the decimal part `.80` is missing.

### Risk and impact

Both test failures show the same problem: the API response does not keep the decimal part of `totalprice`.

This can cause:

- The booking price to be shown incorrectly.
- Customers to be charged an incorrect amount.
- Differences between booking records and billing records.
- Incorrect totals in reports or other systems that use the booking price.

### Recommendation

The API team should check how `totalprice` is handled when a booking is received, saved, and returned. The price should keep its decimal value. The exact reason for the truncation cannot be confirmed from API testing alone; the backend code and data storage need to be checked.

### Why the create/read test now passes

To check the other booking fields separately, the create/read test data was changed from `1250.75` to `1250`. The API returns this whole-number value correctly, so the test passes.

This change does not fix the decimal-price problem. The original result (`1250.75` sent and `1250` returned) should still be included in this report as a finding. The price calculation test continues to check the decimal case and currently fails, which keeps the issue visible.

### Latest test run

The latest test run showed:

- `booking.test.js` - Passed
- `auth.test.js` - Passed
- `placeholderPrice.test.js` - Passed
- `priceCalculation.test.js` - Failed (`Expected: 359.8`, `Received: 359`)

**Total: 5 tests passed and 1 test failed.**

The failing price calculation test is expected to remain failing until the API returns the correct decimal price. The test assertion should not be changed to accept `359`, because that would hide the issue.

## Base URL

The default API URL is:

```text
https://restful-booker.herokuapp.com
```

To use another compatible environment, set the `BASE_URL` environment variable.

PowerShell example:

```powershell
$env:BASE_URL="https://restful-booker.herokuapp.com"
npm test
```
