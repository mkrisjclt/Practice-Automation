import { Page } from "@playwright/test";
import { LoginPage } from "./login.page";

export class Pages {
  readonly loginPage: LoginPage;

  constructor(public page: Page) {
    this.loginPage = new LoginPage(this.page);
  }
}
