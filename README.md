# Jones Automation Exercise

## Overview

This project contains a Playwright automation for the callback request form at:

https://test.netlify.app/

## Test Approach

The automation covers the requested successful callback flow and adds focused validation scenarios to verify important form behavior.

The main scenario verifies that:

1. The callback form can be opened.
2. Name, Email, Phone, Company, and Website can be entered.
3. Number of Employees can be changed to `51-500`.
4. The entered values are correctly reflected in the form.
5. Required fields are valid before submission.
6. A screenshot is captured before submission.
7. The `Request a call back` button can be submitted.
8. The Thank You page is actually reached.
9. A console message is printed only after the successful result is verified.

Additional tests verify that:

* An invalid email prevents successful submission.
* Required fields prevent successful submission when left empty.

## Locator Strategy

The tests primarily use Playwright's user-facing locators such as:

* `getByLabel`
* `getByRole`

This keeps the tests readable and avoids relying on implementation-specific CSS selectors where possible.

## Installation

```bash
npm install
npx playwright install chromium
```

## Running the Tests

Run all tests headlessly:

```bash
npx playwright test
```

Run with the browser visible:

```bash
npx playwright test --headed
```

View the last HTML report:

```bash
npx playwright show-report
```

The test configuration also retains screenshots, traces, and videos for failed tests to assist with debugging.

The successful callback scenario captures a screenshot before submission.
