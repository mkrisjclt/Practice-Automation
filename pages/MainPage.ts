import { Page } from '@playwright/test';


export class MainPage {
  readonly page: Page;
  readonly mainTitle;
  readonly elementsMenu;

  constructor(page: Page) {
    this.page = page;
    this.mainTitle = page.locator("//img[contains(@src, 'Toolsqa')]");
    this.elementsMenu = page.locator("//a[contains(@href, '/elements')]");
  }

  async goto() {
    await this.page.goto('https://demoqa.com/');
  }

  async openElementsPage() {
    await this.elementsMenu.waitFor({ state: 'visible' });
    await this.elementsMenu.click();
  }
}
