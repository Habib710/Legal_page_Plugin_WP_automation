import { test, expect } from '@playwright/test';

test('open wordpress login', async ({ page }) => {
  await page.goto('/wp-login.php');

  await expect(page).toHaveURL(/wp-login/);
});