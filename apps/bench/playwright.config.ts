import { defineConfig } from '@playwright/test';

const bench = process.env.BENCH_URL;

export default defineConfig({
  testDir: 'tests',
  workers: 1,
  retries: 0,
  timeout: 10 * 60_000,
  reporter: 'list',
  use: {
    viewport: { width: 1000, height: 700 },
    browserName: 'chromium',
    // Full Chromium in new headless mode: the default headless shell has no GPU, so WebGL arms ran in SwiftShader.
    channel: 'chromium',
  },
  projects: [
    { name: 'bench', testIgnore: 'migration.spec.ts', use: { baseURL: bench ?? 'http://localhost:4173' } },
    // The build inputs leave out migration.html, so its snippets only load from the dev server.
    { name: 'migration', testMatch: 'migration.spec.ts', use: { baseURL: bench ?? 'http://localhost:5175' } },
  ],
  webServer: bench
    ? undefined
    : [
        { command: 'pnpm run preview', url: 'http://localhost:4173/shell.html', reuseExistingServer: false },
        {
          command: 'pnpm exec vite --port 5175 --strictPort',
          url: 'http://localhost:5175/migration.html',
          reuseExistingServer: false,
        },
      ],
});
