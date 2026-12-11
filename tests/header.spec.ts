import { test, expect } from '@playwright/test';
import { headers } from './data/headerLinks';

test.use({ storageState: { cookies: [], origins: [] } });

headers.forEach((header) => {
  test(`check header link for ${header.name}`, async ({ page }) => {
    await page.goto('/');
    await page.getByTestId(header.dataTestId).click();
    await expect(page).toHaveTitle(header.pageTitle);
    await expect(page).toHaveURL(header.url);
  });
});
