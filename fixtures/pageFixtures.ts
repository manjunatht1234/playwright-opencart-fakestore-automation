import { test as base } from '@playwright/test';
import dotenv from 'dotenv';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { LogoutPage } from '../pages/LogoutPage';
import { MyAccountPage } from '../pages/MyAccountPage';
import { RegisterPage } from '../pages/RegisterPage';

dotenv.config();

type PageFixtures = {
  homePage: HomePage;
  loginPage: LoginPage;
  logoutPage: LogoutPage;
  registerPage: RegisterPage;
  myAccountPage: MyAccountPage;
};

export const test = base.extend<PageFixtures>({
  homePage: async ({ page }, use) => {
    const appUrl = process.env.WEB_APP_URL;
    if (!appUrl) {
      throw new Error('WEB_APP_URL must be set in the environment.');
    }

    await page.goto(appUrl);
    await use(new HomePage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  logoutPage: async ({ page }, use) => {
    await use(new LogoutPage(page));
  },
  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },
  myAccountPage: async ({ page }, use) => {
    await use(new MyAccountPage(page));
  },
});

test.afterEach(async ({ page, context }) => {
  if (!page.isClosed()) {
    await page.close();
  }
  await context.close();
});

export { expect } from '@playwright/test';
