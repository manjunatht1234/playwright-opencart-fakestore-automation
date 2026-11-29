import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';

test('Valid Login Flow @master @sanity @regression @web', async ({
  homePage,
  loginPage,
  logoutPage,
  myAccountPage,
  registerPage,
}) => {
  const firstName = RandomDataUtil.getFirstName();
  const lastName = RandomDataUtil.getLastName();
  const email = RandomDataUtil.getEmail().replace('@', `+${Date.now()}@`);
  const telephone = RandomDataUtil.getPhoneNumber();
  const password = RandomDataUtil.getPassword(16);

  await test.step('1) Register a new customer with unique credentials', async () => {
    await homePage.openRegisterPage();
    await registerPage.completeRegistration(firstName, lastName, email, telephone, password);
    expect(await registerPage.isAccountCreatedConfirmationDisplayed()).toBeTruthy();
  });

  await test.step('2) Verify registration and enter the new customer account', async () => {
    await registerPage.continueToMyAccount();
    expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
  });

  await test.step('3) Log out of the registration session', async () => {
    await myAccountPage.logout();
    await expect(logoutPage.headingAccountLogout).toBeVisible();
    await logoutPage.continueToHomePage();
  });

  await test.step('4) Navigate to My Account → Login', async () => {
    await homePage.openLoginPage();
    await expect(loginPage.headingReturningCustomer).toBeVisible();
  });

  await test.step('5) Log in using the newly created credentials', async () => {
    await loginPage.login(email, password);
  });

  await test.step('6) Verify successful authentication', async () => {
    expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
  });

  console.log('Customer registration and valid login completed successfully.');
});