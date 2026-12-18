import { expect, test } from '@playwright/test';

test.describe('Docs pagination, Catalog filters, and live endpoints', () => {
  test('navigates docs articles via Next pagination link', async ({ page }) => {
    await page.goto('/docs/getting-started');
    await expect(page.getByRole('heading', { level: 1, name: 'Getting Started' })).toBeVisible();

    await page.locator('nav[aria-label="Article navigation"] a', { hasText: 'Installation' }).click();
    await expect(page).toHaveURL(/\/docs\/installation$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Installation' })).toBeVisible();
  });

  test('filters catalog skills, shows empty state, and resets cleanly', async ({ page }) => {
    await page.goto('/catalog');
    await page.getByRole('button', { name: 'expo' }).click();
    await expect(page.getByText('fe-expo-offline-native')).toBeVisible();

    const search = page.getByPlaceholder('Filter by name, stack, or rule...');
    await search.fill('zzznonexistent');
    await expect(page.getByText('No skills match your active stack filter or search term.')).toBeVisible();

    await page.getByRole('button', { name: 'Reset filters' }).click();
    await expect(page.getByText('core-feature-architecture')).toBeVisible();
  });

  test('serves installer scripts, SEO files, and brand icons with HTTP 200', async ({ request }) => {
    const checks: readonly { readonly path: string; readonly contains?: string }[] = [
      { path: '/install.sh', contains: '#!/bin/sh' },
      { path: '/install.ps1', contains: 'ErrorActionPreference' },
      { path: '/robots.txt', contains: 'sitemap.xml' },
      { path: '/sitemap.xml', contains: 'taaruu.abdallahdiouf.xyz' },
      { path: '/favicon.ico' },
      { path: '/icon.svg', contains: '<svg' },
      { path: '/apple-icon.jpg' },
    ];

    for (const check of checks) {
      const response = await request.get(check.path);
      expect(response.status(), `${check.path} should return HTTP 200`).toBe(200);
      if (check.contains) {
        expect(await response.text()).toContain(check.contains);
      }
    }
  });
});
