import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';

test('User registration test @master @sanity @regression @web', async ({
  homePage,
  registerPage,
  myAccountPage,
}) => {
  const firstName = RandomDataUtil.getFirstName();
  const lastName = RandomDataUtil.getLastName();
  const email = RandomDataUtil.getEmail().replace('@', `+${Date.now()}@`);
  const telephone = RandomDataUtil.getPhoneNumber();
  const password = RandomDataUtil.getPassword(12);

  await test.step('1) Open My Account and navigate to Register', async () => {
    await homePage.openRegisterPage();
  });

  await test.step('2) Verify the registration page is displayed', async () => {
    expect(await registerPage.isRegisterPageExists()).toBeTruthy();
  });

  await test.step('3) Complete and submit the registration form', async () => {
    await registerPage.completeRegistration(firstName, lastName, email, telephone, password);
  });

  await test.step('4) Verify account creation confirmation', async () => {
    expect(await registerPage.isAccountCreatedConfirmationDisplayed()).toBeTruthy();
  });

  await test.step('5) Verify the new account is available in My Account navigation', async () => {
    await registerPage.continueToMyAccount();
    expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
  });

  console.log('✅ Customer registration completed and account navigation is available.');
});
