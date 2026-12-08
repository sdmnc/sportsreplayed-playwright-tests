import { test as setup, expect } from '@playwright/test';
import path from 'path';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup('authenticate', async ({ page }) => {
  if (!process.env.LOGIN || !process.env.PASSWORD) {
    throw new Error('LOGIN or PASSWORD is not defined in .env');
  }
  await page.goto('/login');
  await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();

  await page.getByLabel('username').fill(process.env.LOGIN);
  await page.getByLabel('password').fill(process.env.PASSWORD);
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page.getByTestId('nav-user-profile')).toBeVisible();
  await page.context().storageState({ path: authFile });
});
