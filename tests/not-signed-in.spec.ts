import { test, expect } from '@playwright/test';

test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Open main page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('has title', async ({ page }) => {
    await expect(page).toHaveTitle('SportsReplayed — Track. Review. Discuss.');
  });

  test('check redirect to Sign-in page', async ({ page }) => {
    await page.getByTestId('nav-sign-in').click();

    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();
    await expect(page).toHaveURL('/login');
  });
});

test('check login with wrong password', async ({ page }) => {
  if (!process.env.LOGIN || !process.env.WRONGPASSWORD) {
    throw new Error('LOGIN or WRONGPASSWORD is not defined in .env');
  }
  await page.goto('/login');
  await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();
  await page.getByLabel('username').fill(process.env.LOGIN);
  await page.getByLabel('password').fill(process.env.WRONGPASSWORD);

  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page.getByText('Invalid credentials')).toBeVisible();
});

test.describe('Login with valid user', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    if (!process.env.LOGIN || !process.env.PASSWORD) {
      throw new Error('LOGIN or PASSWORD is not defined in .env');
    }
    await page.getByLabel('username').fill(process.env.LOGIN);
    await page.getByLabel('password').fill(process.env.PASSWORD);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await expect(page.getByTestId('nav-user-profile')).toBeVisible();
  });

  test('check login', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();
    if (!process.env.LOGIN || !process.env.PASSWORD) {
      throw new Error('LOGIN or PASSWORD is not defined in .env');
    }

    await page.getByLabel('username').fill(process.env.LOGIN);
    await page.getByLabel('password').fill(process.env.PASSWORD);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await expect(page.getByTestId('nav-user-profile')).toBeVisible();
  });
});
