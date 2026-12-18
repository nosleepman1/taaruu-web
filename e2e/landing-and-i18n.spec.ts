import { expect, test } from '@playwright/test';

test.describe('Landing page, i18n, and theme controls', () => {
  test('renders English landing page cleanly with brand icons', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/');
    await expect(page.getByRole('heading', { name: /Production frontend engineering, codified\./i })).toBeVisible();
    await expect(page.locator('link[rel="icon"][href*="favicon.ico"]')).toHaveCount(1);
    await expect(page.locator('link[rel="icon"][href*="icon.svg"]')).toHaveCount(1);
    await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveCount(1);
    expect(errors).toEqual([]);
  });

  test('switches hero installer tabs cleanly', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('curl -fsSL https://taaruu.abdallahdiouf.xyz/install.sh | sh')).toBeVisible();

    await page.getByRole('tab', { name: 'Windows' }).click();
    await expect(page.getByText('irm https://taaruu.abdallahdiouf.xyz/install.ps1 | iex')).toBeVisible();

    await page.getByRole('tab', { name: 'Claude Code' }).click();
    await expect(page.getByText('/plugin marketplace add nosleepman1/taaruu')).toBeVisible();

    await page.getByRole('tab', { name: 'npm / npx' }).click();
    await expect(page.getByText('npx taaruu doctor . && npx taaruu init --dest .')).toBeVisible();
  });

  test('switches locale EN -> FR and toggles theme dark <-> light', async ({ page }) => {
    await page.goto('/');
    const html = page.locator('html');
    await expect(html).toHaveClass(/dark/);

    await page.getByRole('button', { name: 'Toggle dark or light theme' }).click();
    await expect(html).toHaveClass(/light/);

    await page.getByRole('link', { name: 'Switch language' }).click();
    await expect(page).toHaveURL(/\/fr$/);
    await expect(page.getByRole('heading', { name: /ingénierie frontend de production/i })).toBeVisible();
  });
});
