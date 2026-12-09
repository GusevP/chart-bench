import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { test } from 'node:test';

const BENCH = 'http://localhost:5173';

function load(file: string, benchUrl?: string) {
  const env = { ...process.env };
  delete env.BENCH_URL;
  if (benchUrl) env.BENCH_URL = benchUrl;
  const out = execFileSync(
    process.execPath,
    [
      '--input-type=module',
      '-e',
      `const c = (await import(${JSON.stringify(new URL(`../${file}`, import.meta.url).href)})).default;
       console.log(JSON.stringify({ ...c, testIgnore: String(c.testIgnore), testMatch: String(c.testMatch) }));`,
    ],
    { env, encoding: 'utf8' },
  );
  return JSON.parse(out);
}

const servers = (config: { webServer?: unknown }) =>
  [config.webServer ?? []].flat().map(s => (s as { url: string }).url);

test('pnpm bench starts only the preview server and never runs the dev-only migration spec', () => {
  const config = load('playwright.config.ts');
  assert.deepEqual(servers(config), ['http://localhost:4173/shell.html']);
  assert.equal(config.use.baseURL, 'http://localhost:4173');
  assert.equal(config.testIgnore, 'migration.spec.ts');
});

test('with BENCH_URL the default config starts nothing and runs the migration spec against it', () => {
  const config = load('playwright.config.ts', BENCH);
  assert.deepEqual(servers(config), []);
  assert.equal(config.use.baseURL, BENCH);
  assert.equal(config.testIgnore, 'undefined');
});

test('the migration config starts only the dev server, so it needs no dist', () => {
  const config = load('playwright.migration.config.ts');
  assert.deepEqual(servers(config), ['http://localhost:5175/migration.html']);
  assert.equal(config.use.baseURL, 'http://localhost:5175');
  assert.equal(config.testMatch, 'migration.spec.ts');
  assert.equal(config.testIgnore, 'undefined');
  assert.equal(config.use.channel, 'chromium');
});

test('with BENCH_URL the migration config starts nothing', () => {
  const config = load('playwright.migration.config.ts', BENCH);
  assert.deepEqual(servers(config), []);
  assert.equal(config.use.baseURL, BENCH);
});
