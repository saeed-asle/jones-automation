# Billing Form – Test Assignment

## AI Usage Notice

ChatGPT was used for organization and wording refinement.

## A. UI Testing – Findings

I reviewed the billing form from a **functional, usability, security, globalization, accessibility, and performance** perspective.

> **Note:** Since this is a static mock-up, security, performance, API behavior, and backend validation cannot be confirmed. I treat these as risks/areas to verify rather than confirmed defects.

# Findings

1. **No Country field.** The form uses "State or Province" with "Select a state", which appears US-centric and may prevent global customers from entering their billing address.
   **Recommendation:** Add Country and dynamically adapt address fields/validation by country.

2. **Currency is missing.** The amount is shown only as `30.00`.
   **Recommendation:** Display the currency explicitly, e.g. `$30.00 USD`.

3. **No CVV/CVC field.** Depending on the payment provider/card type, security code may be required.
   **Recommendation:** Support required payment fields according to payment-provider requirements.

4. **Card validation is unclear.** The UI does not indicate how invalid card numbers are handled.
   **Recommendation:** Validate format and checksum where applicable, with server-side validation.

5. **Postal Code is not country-specific.** Different countries use different formats.
   **Recommendation:** Apply country-specific postal-code validation.

6. **"MI" is unclear.** Users may not understand the abbreviation.
   **Recommendation:** Use "Middle Initial" or make the meaning clear.

7. **"Credit Card Billing Street Address" is too specific.**
   **Recommendation:** Rename to "Billing Address".

8. **Security risk to verify.** The form collects sensitive payment information.
   **Recommendation:** Verify PCI-compliant processing, tokenization, TLS, and that sensitive data is not unnecessarily stored/logged.

9. **Accessibility/performance cannot be verified from the mock-up.**
   **Recommendation:** Test keyboard navigation, screen readers, focus states, page/API response times, etc.

### Most Severe Bug

The most severe functional issue is the **lack of a Country field and the US-centric State dropdown and CVV Protection**.

Because this is described as a **global SaaS company and payment amount should not be trusted**, customers outside the US may be unable to provide a valid billing address and therefore may be unable to complete payment.

---

# 3. Sample Test Cases

## T-01 – Successful Payment Submission

**Title:** Successfully submit valid billing information

**Preconditions:**

The billing page is displayed and a valid payment method is available.

**Steps:**

1. Select a supported card type.
2. Enter a valid card number.
3. Enter a valid cardholder name.
4. Enter a valid expiration month and future year.
5. Enter valid billing address information.
6. Enter a valid postal code.
7. Enter a valid CVV if required by the payment flow.
8. Click `Continue`.

**Expected Result:**

* All fields pass validation.
* The payment request is submitted successfully.
* The user proceeds to the next expected confirmation/payment state.
* No sensitive payment information is exposed in the UI or error messages.

---

## T-02 – Non-US Billing Address

**Steps:**

1. Select a non-US country.
2. Enter a valid address for that country.
3. Enter the appropriate postal code.
4. Verify State/Province behavior.
5. Submit valid payment information.

**Expected:**

* The user can enter a valid address for the selected country.
* A US state is not incorrectly required.
* Country-specific address/postal-code validation is applied.
* Payment can proceed.

**Purpose:** This test is designed to expose the most severe issue identified above.

---

## TC-002 – Invalid or Expired Card

**Title:** Prevent submission of invalid or expired card details

**Steps:**

1. Enter an invalid card number.
2. Enter otherwise valid billing information.
3. Enter an expired card expiration date.
4. Click `Continue`.

**Expected Result:**

* The payment must not be submitted.
* Clear validation feedback is displayed.
* No payment transaction is initiated.
* The user remains on the billing page and can correct the invalid information.

---

## T-03 – Payment Amount Tampering

**Title:** Prevent client-side manipulation of the payment amount

**Steps:**

1. Open the billing page.
2. Identify the payment amount used by the client-side request.
3. Modify the amount using browser developer tools or by intercepting the request.
4. Replace the original amount with a lower value.
5. Submit the payment request.

**Expected Result:**

* The backend does not trust the manipulated client-side amount.
* The server calculates or validates the expected amount.
* The payment is processed only for the authorized amount.
* The manipulated request is rejected or corrected.

---

# C. Product Solution

## Problem

The current design assumes a US-style billing address:

> `State or Province → Select a state`

There is no Country field.

## Proposed Solution

Make **Country** the first field and dynamically change the address fields and validation rules.

Example:

```text
Country *
[ United Kingdom ▼ ]

Address Line 1 *
[________________]

Address Line 2
[________________]

City / Town *
[________________]

State / Province
[________________]

Postal Code
[________________]
```

Examples:

* **US:** State + ZIP Code
* **Canada:** Province + Postal Code
* **UK:** Postcode
* Countries without states/provinces: State/Province should be optional or hidden.

The payment amount should also explicitly display its currency:

```text
Payment Amount
$30.00 USD
```

---

# Automation Approach

Using **Playwright + Mocha**, I would create data-driven tests covering:

* Valid/invalid card numbers
* Expired cards
* Required fields
* Different card types
* Different countries
* Country-specific postal codes
* Successful/failed payments
* Duplicate submission
* Keyboard/accessibility behavior

Example test data:

```javascript
const billingData = [
  {
    country: "United States",
    state: "California",
    postalCode: "94105"
  },
  {
    country: "United Kingdom",
    state: "",
    postalCode: "SW1A 1AA"
  },
  {
    country: "Canada",
    state: "Ontario",
    postalCode: "M5V 3A8"
  }
];
```

---

# Final Assessment

The highest-priority issue is:

> **The billing form appears to be US-centric and does not provide a Country field, which may prevent global customers from completing payment.**

I would solve this with a **country-first billing-address design**, country-specific validation, and explicit currency display.

For the implemented application, I would additionally verify payment security, server-side validation, API behavior, accessibility, and performance.





