import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { LoginPage } from './LoginPage';

export class LoggedInPage extends BasePage {
  private successMessage: Locator;
  private logoutButton: Locator;

  constructor(page: Page) {
    super(page);

    this.successMessage = page.getByText('Logged In Successfully');
    this.logoutButton = page.getByRole('link', { name: 'Log out' });
  }

  async expectSuccessfulLogin(): Promise<void> {
    await this.expectPageUrl(
      'https://practicetestautomation.com/logged-in-successfully/'
    );

    await expect(this.successMessage).toBeVisible();
  }

  async logout(): Promise<LoginPage> {
    await this.logoutButton.click();

    return new LoginPage(this.page);
  }
}
