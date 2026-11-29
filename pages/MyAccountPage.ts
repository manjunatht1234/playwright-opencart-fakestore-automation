import { Locator, Page } from '@playwright/test';

export class MyAccountPage {
  // Locators
  private readonly headingMyAccount: Locator;
  private readonly linkLogout: Locator;

  constructor(page: Page) {
    // Initialize locators with CSS selectors
    this.headingMyAccount = page.locator('#content').getByRole('heading', {
      name: 'My Account',
      exact: true,
    });
    this.linkLogout = page.getByRole('link', { name: 'Logout', exact: true });
  }

  /**
   * Checks whether the customer account page and signed-in navigation are displayed.
   * @returns Promise<boolean> - Whether the account page and logout link are visible
   */
  async isMyAccountPageExists(): Promise<boolean> {
    await this.headingMyAccount.waitFor({ state: 'visible' });
    await this.linkLogout.waitFor({ state: 'visible' });
    return true;
  }

  /**
   * Checks whether signed-in navigation is visible.
   */
  async isAuthenticated(): Promise<boolean> {
    return this.linkLogout.isVisible();
  }

  /**
   * Signs out the current customer.
   */
  async logout(): Promise<void> {
    await this.linkLogout.click();
  }
}
