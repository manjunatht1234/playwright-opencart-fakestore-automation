import { Locator, Page } from '@playwright/test';

export class HomePage {
  private readonly page: Page;

  // Locators
  private readonly linkMyAccount: Locator;
  private readonly linkRegister: Locator;
  private readonly linkLogin: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.linkMyAccount = page.locator('a[title="My Account"]');
    this.linkRegister = page.getByRole('link', { name: 'Register', exact: true });
    this.linkLogin = page.locator('#top-links .dropdown-menu a[href*="route=account/login"]');
  }

  /**
   * Opens the registration page from the My Account menu.
   */
  async openRegisterPage(): Promise<void> {
    try {
      await this.linkMyAccount.click();
      await this.linkRegister.click();
      await this.page.waitForURL(/route=account\/register/);
    } catch (error) {
      console.log(`Error opening registration page: ${error}`);
      throw error;
    }
  }

  /**
   * Opens the login page from the My Account menu.
   */
  async openLoginPage(): Promise<void> {
    await this.linkMyAccount.click();
    await this.linkLogin.click();
    await this.page.waitForURL(/route=account\/login/);
  }
}
