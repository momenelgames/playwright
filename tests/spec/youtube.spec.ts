import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.cartier.com/en-us/love-cartier.html');
  await page.getByRole('menu', { name: 'Jewelry', exact: true }).click();
  await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();
  await expect(page.locator('#main')).toContainText('A Love Story Without Limits');
  await page.getByRole('link', { name: 'Discover' }).first().click();
  await expect(page.getByRole('button', { name: 'ADD TO BAG' })).toBeVisible();
  await page.getByRole('button', { name: 'ADD TO BAG' }).click();
});