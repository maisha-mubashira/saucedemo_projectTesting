import { test, expect } from '@playwright/test';
import standard_userAction from './actions/standard_userAction';


test('Add Cart and Verify', async ({ page }) => {

  const actions = new standard_userAction(page);

  await page.goto('https://www.saucedemo.com/');

  await actions.login ('standard_user');
  await actions.password('secret_sauce');
  await actions.resetAppState();
  await actions.addThreeProducts();
  await actions.goToCart();
  expect(await actions.getCartItemCount()).toBe(3);
  await actions.checkout();
  expect(await actions.getTotalPrice()).toContain('Total');
  await actions.finishOrder();
  expect(await actions.getSuccessMessage()).toBe('Thank you for your order!');
  await actions.resetAppState();
  await actions.logout();
});