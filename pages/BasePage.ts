import { Page, expect } from '@playwright/test';

export class BasePage {

  constructor(protected page: Page) {}
  
  async expectPageUrl(url: string | RegExp): Promise<void> {
    await expect(this.page).toHaveURL(url);
  }

}
