import { defineConfig, devices } from '@playwright/test';

// Target: TodoMVC demo app (no local server to manage; the app is hosted by playwright.dev).
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  retries: process.env['CI'] ? 1 : 0,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],
  use: {
    // No trailing-slash path here: `baseURL` + a leading-slash `goto('/...')` resolves against the
    // origin, not this path (see TodoPage.goto), which would 404 on GitHub Pages.
    baseURL: 'https://demo.playwright.dev',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
