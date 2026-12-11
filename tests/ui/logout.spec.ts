import { test, expect } from '../fixtures';
import { LoggedInPage } from '../../pages/LoggedInPage';

test.describe('Logout Flow', () => {
  test('should log out successfully', async ({ page }) => {
    // Step 1: Start already logged in, using the saved session
    // from auth.setup.ts (playwright/.auth/user.json) - no manual
    // login here, that's login.spec.ts's job.
    const loggedInPage = new LoggedInPage(page);
    await page.goto(`${process.env.UI_BASE_URL}/logged-in-successfully/`);
    await loggedInPage.expectSuccessfulLogin();

    // Step 2: Log out
    const backToLoginPage = await loggedInPage.logout();

    // Step 3: Verify we're back on the login page
    await backToLoginPage.expectPageUrl('https://practicetestautomation.com/practice-test-login/');

    // Step 4: Verify the login form itself is usable again, not just the right URL
    await backToLoginPage.expectLoginFormVisible();
  });
});
