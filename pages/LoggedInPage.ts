import { Page, Locator, expect } from '@playwright/test';
import { LoginPage } from './LoginPage';

export class LoggedInPage {
  private successMessage: Locator;
  private logoutButton: Locator;

  constructor(private page: Page) {
    this.successMessage = page.getByText('Logged In Successfully');
    this.logoutButton = page.getByRole('link', { name: 'Log out' });
  }

  async expectSuccessfulLogin() {
    await expect(this.page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/');
    await expect(this.successMessage).toBeVisible();
  }

async logout(): Promise<LoginPage> {
  await this.logoutButton.click();

  return new LoginPage(this.page);
}
}