Feature: Login

Background:
Given I am on the login page

Scenario: Successful login
When I enter the valid username and valid password and click sign in
Then I see the page is successfully logged in

Scenario: Invalid username
When I enter invalid username but valid password
Then the page does not sign in