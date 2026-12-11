# SportsReplayed Playwright Tests

This is the project dedicated to UI Automation testing for the site www.sportsreplayed.com. Here we test main and additional user flows such as login, logout, leave a review (planned) etc.

## Stack

- TypeScript
- Playwright
- Node.js
- dotenv
- GitHub Actions

## Test Coverage

- Main Page:
  - Page Title
  - Redirect to login page
- Login Page:
  - Page Header
  - Login with correct password
  - Login with wrong password
- Profile Page:
  - Logout flow

## How to run

1. `npm install`
2. `npx playwright install chromium`
3. `cp .env.example .env`

   Then open `.env` and fill in your values (see Environment variables).

4. `npx playwright test`

## Environment variables

- `LOGIN` for user login
- `PASSWORD` correct password for user login
- `WRONGPASSWORD` wrong password for negative scenarios
