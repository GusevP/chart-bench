import { defineConfig } from '@playwright/test';

import base from './playwright.config.ts';

const bench = process.env.BENCH_URL;

export default defineConfig({
  ...base,
  testIgnore: undefined,
  testMatch: 'migration.spec.ts',
  use: { ...base.use, baseURL: bench ?? 'http://localhost:5175' },
  webServer: bench
    ? undefined
    : {
        command: 'pnpm exec vite --port 5175 --strictPort',
        url: 'http://localhost:5175/migration.html',
        reuseExistingServer: false,
      },
});
