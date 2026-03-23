import { Page, expect } from '@playwright/test';

export class TextBoxPage {
  readonly page: Page;

  readonly textBoxMenu;
  readonly fullName;
  readonly email;
  readonly currentAddress;
  readonly permanentAddress;
  readonly submitBtn;

  readonly outputBox;
  readonly resultFullName;
  readonly resultEmail;
  readonly resultCurrentAdd;
  readonly resultPermanentAdd;

  constructor(page: Page) {
    this.page = page;

    this.textBoxMenu = page.locator("//a[contains(@class,'router-link') and @href='/text-box']");
    this.fullName = page.locator("//input[@id='userName']");
    this.email = page.locator("//input[@id='userEmail']");
    this.currentAddress = page.locator("//textarea[@id='currentAddress']");
    this.permanentAddress = page.locator("//textarea[@id='permanentAddress']");
    this.submitBtn = page.locator("//button[@class='btn btn-primary']");

    this.outputBox = page.locator("//div[@id='output']//div[contains(@class,'border')]");
    this.resultFullName = page.locator("//div[@id='userName-wrapper']");
    this.resultEmail = page.locator("//div[@id='userEmail-wrapper']");
    this.resultCurrentAdd = page.locator("//div[@id='currentAddress-wrapper']");
    this.resultPermanentAdd = page.locator("//div[@id='permanentAddress-wrapper']");
  }

  async openTextBoxPage() {
    await this.textBoxMenu.waitFor({ state: 'visible' });
    await this.textBoxMenu.click();
  }

  async fillForm(fullname: string, email: string, current: string, permanent: string) {
    await this.fullName.fill(fullname);
    await this.email.fill(email);
    await this.currentAddress.fill(current);
    await this.permanentAddress.fill(permanent);
    await this.submitBtn.click();
  }

  async verifyOutputVisible() {
    await expect(this.outputBox).toBeVisible();
    await expect(this.resultFullName).toBeVisible();
    await expect(this.resultEmail).toBeVisible();
    await expect(this.resultCurrentAdd).toBeVisible();
    await expect(this.resultPermanentAdd).toBeVisible();
  }
}