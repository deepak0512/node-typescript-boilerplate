import { defineConfig } from '@playwright/test';

// The web server is built output (`npm run build` first); it binds to loopback only.
export default defineConfig({
  testDir: '.',
  reporter: [['list'], ['html', { outputFolder: 'playwright-report', open: 'never' }]],
  use: { baseURL: 'http://127.0.0.1:3100' },
  webServer: {
    command: 'node ../build/doc-sync/web.js',
    url: 'http://127.0.0.1:3100',
    env: { PORT: '3100' },
    reuseExistingServer: false,
  },
});
