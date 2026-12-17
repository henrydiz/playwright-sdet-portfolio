Scenario: Login with empty password

Preconditions
- The user is on the login page
- The user will enter a valid username, but keep the password field empty

Steps
- Leave the password field empty
- Enter a valid username
- Click on the submit button

Expected results
- The user should not be able to sign into the website
- The user should be shown an error message reading "Your password is invalid!"

Tags
@regression

New Page Object method needed: None