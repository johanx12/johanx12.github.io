import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  reporter: process.env.CI ? 'github' : 'list',
  // E2E_BASE_URL=https://johanx12.github.io runs the suite against production.
  use: { baseURL: process.env.E2E_BASE_URL ?? 'http://localhost:4391' },
  ...(process.env.E2E_BASE_URL ? {} : { webServer: { command: 'npx astro build && PORT=4391 node scripts/serve.ts', url: 'http://localhost:4391/es/', reuseExistingServer: false, timeout: 120_000 } }),
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
