import { test, expect } from '@playwright/test';
import performance_action from './actions/performance_action';


test('Performance User Sorting Product', async ({ page }) => {

  const actions = new performance_action(page);

  await page.goto('https://www.saucedemo.com/');

  await actions.login ('performance_glitch_user');
  await actions.password('secret_sauce');
  await actions.resetAppState();
  await actions.sortByZtoA();
  await actions.addFirstProductToCart();
  await actions.goToCart();
  
  const productNames = await actions.getProductNames();
  expect(productNames.length).toBeGreaterThan(0);
  await actions.checkout();
  expect(await actions.getTotalPrice()).toContain('Total');
  await actions.finishOrder();
  expect(await actions.getSuccessMessage()).toBe('Thank you for your order!');
  await actions.resetAppState();
  await actions.logout();
});