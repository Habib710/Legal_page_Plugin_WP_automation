import { test } from '@playwright/test';

test('login and save session', async ({ page }) => {
  await page.goto('/wp-login.php');

  await page.fill('#user_login', 'Habib@test');
  await page.fill('#user_pass', '221');

  await page.click('#wp-submit');

  await page.context().storageState({ path: 'storageState.json' });
});