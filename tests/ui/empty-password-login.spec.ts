import { test } from '../fixtures';
import { users } from '../../data/users';

// Precondition: user is not logged in
test.use({ storageState: { cookies: [], origins: [] } });

test.beforeEach(async ({ loginPage }) => {
  await loginPage.goto();
});

test('should show error for empty password @regression', async ({ loginPage }) => {
  await test.step('Leave the password field empty, enter a valid username, and click the Submit button', async () => {
    await loginPage.login(users.validUser.username, '');
  });

  await test.step('The user is not signed in and stays on the login page', async () => {
    await loginPage.expectPageUrl(/\/practice-test-login\/$/);
    await loginPage.expectLoginFormVisible();
  });

  await test.step('An error message is shown reading "Your password is invalid!"', async () => {
    await loginPage.expectLoginError('Your password is invalid!');
  });
});
