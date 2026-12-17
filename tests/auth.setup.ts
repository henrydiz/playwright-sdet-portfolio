import { test as setup } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { users } from '../data/users';

const authFile = 'playwright/.auth/user.json';

setup('authenticate user', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();

  await loginPage.loginSuccessfully(
    users.validUser.username,
    users.validUser.password
  );

  //this is the file where the authentication state will be saved
  await page.context().storageState({ path: authFile });
});
