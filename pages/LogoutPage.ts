import { Locator, Page } from '@playwright/test';

export class LogoutPage {
  readonly headingAccountLogout: Locator;
  private readonly linkContinue: Locator;

  constructor(page: Page) {
    this.headingAccountLogout = page.getByRole('heading', {
      name: 'Account Logout',
      exact: true,
    });
    this.linkContinue = page.getByRole('link', { name: 'Continue', exact: true });
  }

  async continueToHomePage(): Promise<void> {
    await this.linkContinue.click();
  }
}
