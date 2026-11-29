import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';

test('Invalid Login Flow @master @sanity @regression @web', async ({
  homePage,
  loginPage,
  myAccountPage,
}) => {
  const invalidEmail = RandomDataUtil.getEmail();
  const invalidPassword = RandomDataUtil.getPassword(16);

  await test.step('1) Open the application and navigate to My Account → Login', async () => {
    await homePage.openLoginPage();
  });

  await test.step('2) Verify the login page is displayed', async () => {
    await expect(loginPage.headingReturningCustomer).toBeVisible();
  });

  await test.step('3) Enter invalid credentials and submit', async () => {
    await loginPage.login(invalidEmail, invalidPassword);
  });

  await test.step('4) Verify the invalid credentials warning is displayed', async () => {
    await expect(loginPage.invalidCredentialsWarning).toContainText(
      'Warning: No match for E-Mail Address and/or Password.',
    );
  });

  await test.step('5) Verify the customer is not authenticated', async () => {
    await expect(loginPage.headingReturningCustomer).toBeVisible();
    expect(await myAccountPage.isAuthenticated()).toBe(false);
  });
});
