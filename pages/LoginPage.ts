import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { LoggedInPage } from './LoggedInPage';

export class LoginPage extends BasePage {
  private usernameInput: Locator;
  private passwordInput: Locator;
  private submitButton: Locator;
  private errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.getByRole('textbox', { name: 'Username' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.errorMessage = page.locator('#error');
  }

  async goto(): Promise<void> {
    await this.page.goto(`${process.env.UI_BASE_URL}/practice-test-login/`);
  }

  async login(
    username: string,
    password: string
  ): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async loginSuccessfully(
    username: string,
    password: string
  ): Promise<LoggedInPage> {
    await this.login(username, password);

    const loggedInPage = new LoggedInPage(this.page);
    await loggedInPage.expectSuccessfulLogin();

    return loggedInPage;
  }

  async expectLoginError(message: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(message);
  }

  async expectNotLoginError(): Promise<void> {
  await expect(this.errorMessage).not.toBeVisible();
}

  async expectLoginFormVisible(): Promise<void> {
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.submitButton).toBeVisible();
  }
}
