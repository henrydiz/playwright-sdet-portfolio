import { test } from '../fixtures';
import { users } from '../../data/users';

// Precondition: user is not logged in
test.use({ storageState: { cookies: [], origins: [] } });

test.beforeEach(async ({ loginPage }) => {
  await loginPage.goto();
});

test('should show error for invalid username @regression', async ({ loginPage }) => {
  await test.step('Enter the invalid username, enter a valid password, and click the Submit button', async () => {
    await loginPage.login(
      users.invalidUsernameUser.username,
      users.invalidUsernameUser.password
    );
  });

  await test.step('Login fails and the user stays on the login page', async () => {
    await loginPage.expectPageUrl(/\/practice-test-login\/$/);
    await loginPage.expectLoginFormVisible();
  });

  await test.step('An error message is shown reading "Your username is invalid!"', async () => {
    await loginPage.expectLoginError('Your username is invalid!');
  });
});
