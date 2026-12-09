import { defineConfig } from '@playwright/test';

const bench = process.env.BENCH_URL;

export default defineConfig({
  testDir: 'tests',
  // The preview build leaves out migration.html: without BENCH_URL that spec runs from playwright.migration.config.ts.
  testIgnore: bench ? undefined : 'migration.spec.ts',
  workers: 1,
  retries: 0,
  timeout: 10 * 60_000,
  reporter: 'list',
  use: {
    baseURL: bench ?? 'http://localhost:4173',
    viewport: { width: 1000, height: 700 },
    browserName: 'chromium',
    // Full Chromium in new headless mode: the default headless shell has no GPU, so WebGL arms ran in SwiftShader.
    channel: 'chromium',
  },
  webServer: bench
    ? undefined
    : { command: 'pnpm run preview', url: 'http://localhost:4173/shell.html', reuseExistingServer: false },
});
