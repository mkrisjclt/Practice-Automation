import { Page } from '@playwright/test';

export class LoginPage {
  private baseUrl = 'https://www.saucedemo.com/';

  constructor(private page: Page) {}

  // #region Selectors
  private get usernameInput() {
    return this.page.locator('#user-name');
  }
  private get passwordInput() {
    return this.page.locator('#password');
  }
  private get loginButton() {
    return this.page.locator('[data-test="login-button"]');
  }
  private get errorMessageSelector() {
    return this.page.locator('[data-test="error"]');
  }
  // #endregion


  // #region Methods
  async goto() {
    await this.page.goto(this.baseUrl);
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async getErrorMessage() {
    return this.errorMessageSelector.textContent();
  }
  // #endregion
}