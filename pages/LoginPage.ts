import { Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly headingReturningCustomer: Locator;
  readonly invalidCredentialsWarning: Locator;
  private readonly inputEmail: Locator;
  private readonly inputPassword: Locator;
  private readonly buttonLogin: Locator;

  constructor(page: Page) {
    this.headingReturningCustomer = page.getByRole('heading', {
      name: 'Returning Customer',
      exact: true,
    });
    this.invalidCredentialsWarning = page.getByText(
      'Warning: No match for E-Mail Address and/or Password.',
      { exact: false },
    );
    this.inputEmail = page.getByPlaceholder('E-Mail Address', { exact: true });
    this.inputPassword = page.getByPlaceholder('Password', { exact: true });
    this.buttonLogin = page.getByRole('button', { name: 'Login', exact: true });
  }

  /**
   * Enters customer credentials and submits the login form.
   */
  async login(email: string, password: string): Promise<void> {
    await this.inputEmail.fill(email);
    await this.inputPassword.fill(password);
    await this.buttonLogin.click();
  }
}
