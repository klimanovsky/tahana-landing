import { defineConfig, devices } from '@playwright/test';

const PORT = 4321;
const baseURL = `http://localhost:${PORT}/tahana-landing/`;

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL, trace: 'retain-on-failure' },
  projects: [
    {
      name: 'mobile',
      use: { ...devices['Desktop Chrome'], viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true },
    },
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    {
      name: 'reduced-motion',
      use: { ...devices['Desktop Chrome'], viewport: { width: 360, height: 640 }, contextOptions: { reducedMotion: 'reduce' } },
    },
    { name: 'no-js', use: { ...devices['Desktop Chrome'], viewport: { width: 360, height: 640 }, javaScriptEnabled: false } },
  ],
  // Serves the production build (`pnpm build` first), with the base path.
  webServer: {
    command: `pnpm preview`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
});
