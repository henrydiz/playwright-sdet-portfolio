import { test, expect } from '../fixtures';
import { users } from '../../data/users';

test.beforeEach(async ({ loginPage }) => {
  await loginPage.goto();
});

test('should login successfully and logout', async ({ page, loginPage }) => {
  const loggedInPage = await loginPage.loginSuccessfully(
    users.validUser.username,
    users.validUser.password
  );

  await loginPage.expectNotLoginError();

  await loggedInPage.logout();

  await expect(page).toHaveURL(
    'https://practicetestautomation.com/practice-test-login/'
  );
});

test('should show error for invalid password', async ({ loginPage }) => {
  await loginPage.login(
    users.invalidPasswordUser.username,
    users.invalidPasswordUser.password
  );

  await loginPage.expectLoginError('Your password is invalid!');
});
