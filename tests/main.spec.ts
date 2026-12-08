import { test, expect } from '@playwright/test';

test('check logout', async ({ page }) => {
  if (!process.env.LOGIN) {
    throw new Error('LOGIN is not defined in .env');
  }
  await page.goto(`/user/${process.env.LOGIN}`);
  await expect(page.getByTestId('nav-user-profile')).toBeVisible();
  await page.getByRole('button', { name: 'logout' }).click();
  await expect(page.getByTestId('nav-user-profile')).toBeHidden();
  await expect(page.getByTestId('nav-sign-in')).toBeVisible();
  await expect(page).toHaveURL('/');
});
