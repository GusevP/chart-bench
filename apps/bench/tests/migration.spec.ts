import { expect, test } from '@playwright/test';

const SNIPPETS = ['recharts', 'chartjs'].flatMap(lib =>
  ['line', 'stacked-bar', 'area'].map(chart => ({ lib, chart })),
);

const SERIES = {
  line: '.recharts-line-curve',
  'stacked-bar': '.recharts-bar-rectangle',
  area: '.recharts-area-area',
};

for (const { lib, chart } of SNIPPETS) {
  test(`${lib} ${chart} draws`, async ({ page }) => {
    test.setTimeout(30_000);
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => {
      if (message.type() === 'error') errors.push(message.text());
    });
    await page.goto(`/migration.html?lib=${lib}&chart=${chart}`);

    if (lib === 'recharts') {
      await expect(
        page.locator(`svg.recharts-surface ${SERIES[chart as keyof typeof SERIES]}`).first(),
      ).toBeVisible();
    } else {
      await expect
        .poll(() =>
          page.locator('canvas').evaluate((canvas: HTMLCanvasElement) => {
            const { data } = canvas.getContext('2d')!.getImageData(0, 0, canvas.width, canvas.height);
            return data.some((v, i) => i % 4 === 3 && v > 0);
          }),
        )
        .toBe(true);
    }
    expect(errors).toEqual([]);
  });
}

test('an unknown snippet is a page error', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/migration.html?lib=recharts&chart=pie');
  await expect.poll(() => errors).toEqual(['no migration snippet for recharts/pie']);
});
