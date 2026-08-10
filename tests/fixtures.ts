import { test as base, APIRequestContext, request as playwrightRequest } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

type MyFixtures = {
  loginPage: LoginPage;
  api: APIRequestContext;
};

export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

api: async ({}, use) => {
  const api = await playwrightRequest.newContext({
    baseURL: 'https://jsonplaceholder.typicode.com',
  });
  await use(api);
},
});

export { expect } from '@playwright/test';