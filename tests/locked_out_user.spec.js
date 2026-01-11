import { test, expect } from '@playwright/test';
test('Locked out user should see error message', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', 'locked_out_user');
  await page.waitForTimeout(3000);
  await page.fill('#password', 'secret_sauce');
  await page.waitForTimeout(3000);
  await page.click('#login-button');

  const errorMessage = await page.textContent('[data-test="error"]');
  await page.waitForTimeout(3000);
  expect(errorMessage).toContain('Sorry, this user has been locked out');

});
