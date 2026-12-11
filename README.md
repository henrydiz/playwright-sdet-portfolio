# Playwright SDET Portfolio

![Playwright Tests](https://github.com/henrydiz/playwright-sdet-portfolio/actions/workflows/playwright.yml/badge.svg)

Automation portfolio built with Playwright and TypeScript.

## Technologies

* Playwright
* TypeScript
* Page Object Model
* API Testing
* Git
* GitHub Actions (CI)

## Current Coverage

### API Testing

* GET Users
* Create User (POST)
* Update User (PUT)
* Delete User (DELETE)
* Request Chaining
* Response Validation

### UI Testing (Page Object Model)

* Successful login
* Login with invalid password
* Logout

## Project Structure

```
pages/
├── BasePage.ts
├── LoginPage.ts
└── LoggedInPage.ts

tests/
├── api/
│ ├── user.api.spec.ts
│ └── create-user.api.spec.ts
├── ui/
│ ├── login.spec.ts
│ └── logout.spec.ts
└── auth.setup.ts
```

## Run Tests

```bash
npx playwright test
```

## Goal

Build a complete QA Automation and SDET portfolio covering:

* API Automation
* UI Automation
* Page Object Model
* GitHub Actions
* JSON Schema Validation
* Authentication Testing
