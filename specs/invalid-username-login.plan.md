# Scenario: Login attempt with invalid username

## Preconditions
- User is on the login page (not already logged in)
- `invalidUsernameUser` test data exists in `data/users.ts` (username: "wrongUser", valid password)

## Steps
1. Enter the invalid username ("wrongUser")
2. Enter a valid password
3. Click the Submit button

## Expected results
- Step 3: Login fails — user stays on the login page, no dashboard/logged-in page loads
- Step 3: An error message is shown reading "Your username is invalid!"

## Suggested tags
@regression

## New Page Object methods needed
None — `LoginPage.login(username, password)` and `LoginPage.expectLoginError(message)` already exist and cover this flow exactly.
