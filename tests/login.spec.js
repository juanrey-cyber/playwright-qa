// Login test — https://the-internet.herokuapp.com/login
// Demo credentials published on the practice site itself (not real accounts):
// username: tomsmith / password: SuperSecretPassword!
// One test only, no Page Object Model, no fixtures: just the browser,
// the page and three checks.
const { test, expect } = require('@playwright/test');

test('login with valid credentials shows the success message', async ({ page }) => {
  await page.goto('/login');

  await page.fill('#username', 'tomsmith');
  await page.fill('#password', 'SuperSecretPassword!');
  await page.click('button[type="submit"]');

  // 1. We landed on the secure area.
  await expect(page).toHaveURL(/.*\/secure/);
  // 2. The success message is shown.
  await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
  // 3. The Logout button is visible, so the session is active.
  await expect(page.locator('a[href="/logout"]')).toBeVisible();
});
