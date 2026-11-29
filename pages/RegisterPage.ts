import { Locator, Page } from '@playwright/test';

export class RegisterPage {
  // Locators
  private readonly headingRegisterAccount: Locator;
  private readonly inputFirstName: Locator;
  private readonly inputLastName: Locator;
  private readonly inputEmail: Locator;
  private readonly inputTelephone: Locator;
  private readonly inputPassword: Locator;
  private readonly inputPasswordConfirm: Locator;
  private readonly checkboxPrivacyPolicy: Locator;
  private readonly buttonContinue: Locator;
  private readonly headingAccountCreated: Locator;
  private readonly linkContinue: Locator;

  constructor(page: Page) {
    // Initialize locators with CSS selectors
    this.headingRegisterAccount = page.getByRole('heading', { name: 'Register Account', exact: true });
    this.inputFirstName = page.getByPlaceholder('First Name', { exact: true });
    this.inputLastName = page.getByPlaceholder('Last Name', { exact: true });
    this.inputEmail = page.getByPlaceholder('E-Mail', { exact: true });
    this.inputTelephone = page.getByPlaceholder('Telephone', { exact: true });
    this.inputPassword = page.getByPlaceholder('Password', { exact: true });
    this.inputPasswordConfirm = page.getByPlaceholder('Password Confirm', { exact: true });
    this.checkboxPrivacyPolicy = page.getByRole('checkbox');
    this.buttonContinue = page.getByRole('button', { name: 'Continue', exact: true });
    this.headingAccountCreated = page.getByRole('heading', {
      name: 'Your Account Has Been Created!',
      exact: true,
    });
    this.linkContinue = page.getByRole('link', { name: 'Continue', exact: true });
  }

  /**
   * Checks whether the registration page is displayed.
   * @returns Promise<boolean> - Whether the registration heading is visible
   */
  async isRegisterPageExists(): Promise<boolean> {
    await this.headingRegisterAccount.waitFor({ state: 'visible' });
    return true;
  }

  /**
   * Completes and submits the customer registration form.
   * @param firstName - Customer first name
   * @param lastName - Customer last name
   * @param email - Customer email address
   * @param telephone - Customer telephone number
   * @param password - Customer password
   */
  async completeRegistration(
    firstName: string,
    lastName: string,
    email: string,
    telephone: string,
    password: string,
  ): Promise<void> {
    try {
      await this.inputFirstName.fill(firstName);
      await this.inputLastName.fill(lastName);
      await this.inputEmail.fill(email);
      await this.inputTelephone.fill(telephone);
      await this.inputPassword.fill(password);
      await this.inputPasswordConfirm.fill(password);
      await this.checkboxPrivacyPolicy.check();
      await this.buttonContinue.click();
    } catch (error) {
      console.log(`Error completing customer registration: ${error}`);
      throw error;
    }
  }

  /**
   * Checks whether the account-created confirmation is displayed.
   * @returns Promise<boolean> - Whether the confirmation heading is visible
   */
  async isAccountCreatedConfirmationDisplayed(): Promise<boolean> {
    await this.headingAccountCreated.waitFor({ state: 'visible' });
    return true;
  }

  /**
   * Continues from the confirmation page to the customer account.
   */
  async continueToMyAccount(): Promise<void> {
    await this.linkContinue.click();
  }
}
