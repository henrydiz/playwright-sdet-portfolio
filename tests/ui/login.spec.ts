import { test, expect } from '../fixtures';
import { LoggedInPage } from '../../pages/LoggedInPage';

test('should login successfully and logout', async ({ page, loginPage }) => {

  await loginPage.goto();

  const loggedInPage = await loginPage.login('student','Password123');

  await loggedInPage.expectSuccessfulLogin();

  await loggedInPage.logout();

  await expect(page).toHaveURL(
    'https://practicetestautomation.com/practice-test-login/'
  );
});

test('should show error for invalid password', async ({ page, loginPage }) => {

  await loginPage.goto();
  await loginPage.login('student', 'WrongPassword');

  await loginPage.expectLoginError('Your password is invalid!');
});