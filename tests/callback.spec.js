const { test, expect } = require('@playwright/test');

test.describe('Jones Callback Form', () => {
  const testData = {
    name: 'Said Asla',
    email: 'saaedasle1@gmail.com',
    phone: '0523855607',
    company: 'Said Company',
    website: 'https://www.linkedin.com',
    employees: '51-500'
  };

function getCallbackForm(page) {
    return {
    name: page.getByLabel('Name'),
    email: page.getByLabel('Email'),
    phone: page.getByLabel('Phone'),
    company: page.getByLabel('Company'),
    website: page.getByLabel('Website'),
      employees: page.getByLabel('Number of Employees'),
      submit: page.getByRole('button', {
        name: 'Request a call back'
      })
    };
  }

  async function fillCallbackForm(form, data = testData) {
    await form.name.fill(data.name);
    await form.email.fill(data.email);
    await form.phone.fill(data.phone);
    await form.company.fill(data.company);
    await form.website.fill(data.website);

    await form.employees.selectOption({
      label: data.employees
    });
  }

  // ============================================================
  // TEST 1 - Happy Path
  // ============================================================

  test('should successfully submit a valid callback request', async ({
    page
  }) => {
    await page.goto('/');

    const form = getCallbackForm(page);

    await fillCallbackForm(form);

    // Verify that all entered values were accepted by the form.
    await expect(form.name).toHaveValue(testData.name);
    await expect(form.email).toHaveValue(testData.email);
    await expect(form.phone).toHaveValue(testData.phone);
    await expect(form.company).toHaveValue(testData.company);
    await expect(form.website).toHaveValue(testData.website);

    // Bonus: verify that the number of employees was changed.
    await expect(form.employees).toHaveValue('51-500');

    // Verify that required fields contain valid values.
    await expect(form.name).toHaveJSProperty('validity.valid', true);
    await expect(form.email).toHaveJSProperty('validity.valid', true);
    await expect(form.phone).toHaveJSProperty('validity.valid', true);

    await expect(form.submit).toBeVisible();
    await expect(form.submit).toBeEnabled();

    // Take the screenshot before submit.
    await page.screenshot({
      path: 'screenshots/before-callback.png',
      fullPage: true
    });

    await form.submit.click();

    // Verify that the submission reached the Thank You page.
    await expect(page).toHaveURL(/thank/i);
    await expect(page.locator('body')).toContainText(/thank/i);

    console.log('Reached the Thank You page');
  });

  // TEST 2 - Invalid Email

  test('should prevent submission with an invalid email address', async ({
    page
  }) => {
    await page.goto('/');

    const form = getCallbackForm(page);

    await fillCallbackForm(form);

    const invalidEmail = 'invalid-email';

    await form.email.fill(invalidEmail);

    // Verify  email validation.
    await expect(form.email).toHaveJSProperty(
      'validity.valid',
      false
    );

    await expect(form.email).toHaveJSProperty(
      'validity.typeMismatch',
      true
    );

    await form.submit.click();

    // The invalid form should not navigate to the Thank You page.
    await expect(page).not.toHaveURL(/thank/i);
  });

  // TEST 3 - Required Fields

 test('should prevent submission when a required field is empty', async ({
  page
}) => {
  await page.goto('/');

  const form = getCallbackForm(page);

  const requiredFields = [
    {
      name: 'Name',
      locator: form.name,
      value: testData.name
    },
    {
      name: 'Email',
      locator: form.email,
      value: testData.email
    },
    {
      name: 'Phone',
      locator: form.phone,
      value: testData.phone
    }
  ];

  for (const field of requiredFields) {
    // Start each iteration with a valid form.
    await fillCallbackForm(form);

    await field.locator.fill('');

    // Verify  invalid field because it is empty.
    await expect(field.locator).toHaveJSProperty(
      'validity.valid',
      false
    );

    await expect(field.locator).toHaveJSProperty(
      'validity.valueMissing',
      true
    );

    // Try to submit the invalid form.
    await form.submit.click();

    // The form should not reach the Thank You page.
    await expect(page).not.toHaveURL(/thank/i);
  }
});
});