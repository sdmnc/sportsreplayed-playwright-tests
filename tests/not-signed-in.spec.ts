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

test.describe('Registration Page', () => {
  const password = process.env.PASSWORD;
  const emailPrefix = process.env.EMAIL_PREFIX;
  const emailDomain = process.env.EMAIL_DOMAIN;

  if (!password || !emailPrefix || !emailDomain) {
    throw new Error(
      'PASSWORD or EMAIL_PREFIX or EMAIL_DOMAIN is not defined in .env',
    );
  }

  test.beforeEach(async ({ page }) => {
    await page.goto('/register');
    await expect(
      page.getByRole('heading', { name: 'Create Account' }),
    ).toBeVisible();
  });

  test('check new successful registration', async ({ page }) => {
    const ms = Date.now();
    const testusername = `testusername${ms}`;
    const testuseremail = `${emailPrefix}+${ms}@${emailDomain}`;

    await page.getByLabel('username').fill(testusername);
    await page.getByLabel('email').fill(testuseremail);
    await page.getByLabel('password').fill(password);
    await page.getByRole('button', { name: 'Create Account' }).click();
    await expect(page.getByTestId('nav-user-profile')).toBeVisible();
    await expect(page.getByTestId('nav-user-profile')).toHaveText(testusername);
    await expect(page).toHaveURL(`/user/${testusername}`);
  });

  test('check wrong email on registration', async ({ page }) => {
    const invalidEmail = page.locator('input[id="email"]:invalid');
    await page.getByLabel('username').fill('testUsernameForWrongEmail');
    await page.getByLabel('email').fill(emailPrefix);
    await page.getByLabel('password').fill(password);
    await page.getByRole('button', { name: 'Create Account' }).click();
    await expect(invalidEmail).toBeVisible();
    await expect(page).toHaveURL('/register');
  });
});
