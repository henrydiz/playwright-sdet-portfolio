(Scenario / Preconditions / Steps / Expected results / Tags /

Scenario: Login with empty username 

Preconditions
- The user is on the login page
- The user will enter a valid password, but keep the username field empty 

Steps 
1. Leave the username field empty 
2. Enter a valid password 
3. Click on the submit button 

Expected results 
- The user should not be able to sign into the website 
- The user should be displayed with an incorrect 

Tags 
@regression

New Page Object method needed: none