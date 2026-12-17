import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
import { defineBddConfig } from 'playwright-bdd';

dotenv.config({
  path: path.resolve(__dirname, '.env'),
});

const bddTestDir = defineBddConfig({
features: 'features/*.feature',
steps: ['features/steps/*.ts', 'tests/fixtures.ts'],
});


export default defineConfig({
  testDir: './tests',

  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report' }],
    ['allure-playwright', { resultsDir: 'allure-results' }],
  ],

  use: {
    baseURL: process.env.UI_BASE_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

projects: [
  {
    name: 'setup',
    testMatch: /.*\.setup\.ts/,
  },

  {
    name: 'chromium',
    dependencies: ['setup'],
    use: {
      ...devices['Desktop Chrome'],
      storageState: 'playwright/.auth/user.json',
    },
  },

  {
   name: 'bdd',
   testDir: bddTestDir,
   use: {
    ...devices['Desktop Chrome'],
  },
},
],
});