import { expect, test } from '@playwright/test';

// GitHub is never contacted: the preview call is stubbed where a success/GitHub failure is needed,
// and malformed input is rejected by the real server before any network call.
test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('previews a valid repository', async ({ page }) => {
  await page.route('**/api/preview', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ markdown: '_Last synced: now_\n\n| Field | Value |\n| --- | --- |\n| Name | demo |' }),
    }),
  );
  await page.getByLabel('GitHub repository').fill('jsynowiec/node-typescript-boilerplate');
  await page.getByRole('button', { name: 'Preview' }).click();
  await expect(page.locator('#result')).toContainText('| Field | Value |');
  await expect(page.locator('#error')).toBeEmpty();
});

test('rejects a malformed repository name', async ({ page }) => {
  await page.getByLabel('GitHub repository').fill('not-a-repo');
  await page.getByRole('button', { name: 'Preview' }).click();
  await expect(page.locator('#error')).toContainText('Invalid --repo');
  await expect(page.locator('#result')).toBeHidden();
});

test('shows an error when GitHub cannot find the repository', async ({ page }) => {
  await page.route('**/api/preview', (route) =>
    route.fulfill({
      status: 502,
      contentType: 'application/json',
      body: JSON.stringify({ error: 'GitHub repository o/r could not be fetched' }),
    }),
  );
  await page.getByLabel('GitHub repository').fill('o/r');
  await page.getByRole('button', { name: 'Preview' }).click();
  await expect(page.locator('#error')).toContainText('could not be fetched');
  await expect(page.locator('#result')).toBeHidden();
});

test('requires the repository field', async ({ page }) => {
  await page.getByRole('button', { name: 'Preview' }).click();
  await expect(page.locator('#repo')).toHaveJSProperty('validity.valueMissing', true);
});
