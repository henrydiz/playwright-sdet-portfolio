import { createBdd } from 'playwright-bdd';
import { test, expect } from '../../tests/fixtures';
import { users } from '../../data/users';

const { Given, When, Then } = createBdd(test);

Given('I am on the login page', async ({ loginPage }) => {
await loginPage.goto();
});

When('I enter the valid username and valid password and click sign in', async ({ loginPage }) => {
await loginPage.login(users.validUser.username, users.validUser.password);
});

Then('I see the page is successfully logged in', async ({ page }) => {
await expect(page).toHaveURL(/logged-in-successfully/);
});

When('I enter invalid username but valid password', async ({ loginPage }) => {
await loginPage.login(users.invalidUsernameUser.username, users.invalidUsernameUser.password);
});

Then('the page does not sign in', async ({ loginPage }) => {
await loginPage.expectLoginError('Your username is invalid!');
});