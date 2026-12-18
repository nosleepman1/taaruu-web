import { expect, test } from '@playwright/test';

test.describe('Command search palette and interactive Craft Lab', () => {
  test('opens Ctrl+K palette immediately and navigates to docs', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'Open quick search palette' }).waitFor({ state: 'visible' });
    await page.keyboard.press('Control+k');

    const dialog = page.getByRole('dialog', { name: 'Command search' });
    await expect(dialog).toBeVisible();

    const input = dialog.getByPlaceholder('Search docs, skills, agents, or pages...');
    await input.fill('installation');
    await input.press('Enter');

    await expect(page).toHaveURL(/\/docs\/installation$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Installation' })).toBeVisible();
  });

  test('toggles Interactive Doctor scorecard between flaws and 100/100', async ({ page }) => {
    await page.goto('/playground');
    await page.getByRole('button', { name: 'Apply Taaruu Craft' }).click();
    await expect(page.getByText('100/100 (Grade A) — Zero issues detected')).toBeVisible();
    await expect(page.getByText('0 active findings')).toBeVisible();

    await page.getByRole('button', { name: 'Simulate Flaws' }).click();
    await expect(page.getByText('3 active findings')).toBeVisible();
  });

  test('previews skeleton state and completes 3-step MultiStepForm wizard', async ({ page }) => {
    await page.goto('/playground');
    await page.getByRole('button', { name: 'Preview Skeleton' }).click();
    await expect(page.getByRole('status', { name: 'Loading content' })).toBeVisible();

    await page.getByLabel('Feature Slug').fill('invoices');
    await page.getByRole('button', { name: 'Continue', exact: true }).click();
    await page.getByRole('button', { name: 'expo' }).click();
    await page.getByRole('button', { name: 'Continue', exact: true }).click();
    await expect(page.getByText('taaruu init --profile frontend-expo')).toBeVisible();
    await expect(page.getByText('taaruu scaffold feature invoices --stack expo')).toBeVisible();
    await page.getByRole('button', { name: 'Generate Command' }).click();
  });
});
