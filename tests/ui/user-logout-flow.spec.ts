import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';

test('Customer Logout Flow @master @sanity @regression @web', async ({
  page,
  homePage,
  loginPage,
  myAccountPage,
  logoutPage,
  registerPage,
}) => {
  const firstName = RandomDataUtil.getFirstName();
  const lastName = RandomDataUtil.getLastName();
  const email = RandomDataUtil.getEmail().replace('@', `+${Date.now()}@`);
  const telephone = RandomDataUtil.getPhoneNumber();
  const password = RandomDataUtil.getPassword(16);

  await test.step('1) Register a test customer with valid login credentials', async () => {
    await homePage.openRegisterPage();
    await registerPage.completeRegistration(firstName, lastName, email, telephone, password);
    expect(await registerPage.isAccountCreatedConfirmationDisplayed()).toBeTruthy();
    await registerPage.continueToMyAccount();
    await expect.poll(() => myAccountPage.isAuthenticated()).toBe(true);
  });

  await test.step('2) End the registration session to start the login flow', async () => {
    await myAccountPage.logout();
    await expect(logoutPage.headingAccountLogout).toBeVisible();
    await logoutPage.continueToHomePage();
  });

  await test.step('3) Navigate to My Account → Login', async () => {
    await homePage.openLoginPage();
    await expect(loginPage.headingReturningCustomer).toBeVisible();
  });

  await test.step('4) Log in with the valid test customer credentials', async () => {
    await loginPage.login(email, password);
  });

  await test.step('5) Verify authentication succeeds', async () => {
    await expect.poll(() => myAccountPage.isAuthenticated()).toBe(true);
  });

  await test.step('6) Navigate to the account logout option', async () => {
    await myAccountPage.logout();
  });

  await test.step('7) Verify the logout confirmation page is displayed', async () => {
    await expect(logoutPage.headingAccountLogout).toBeVisible();
  });

  await test.step('8) Continue from the logout confirmation page', async () => {
    await logoutPage.continueToHomePage();
  });

  await test.step('9) Verify redirect to the homepage', async () => {
    await expect(page).toHaveURL(/route=common\/home/);
  });

  await test.step('10) Verify authenticated account options are unavailable', async () => {
    await expect.poll(() => myAccountPage.isAuthenticated()).toBe(false);
  });
});
