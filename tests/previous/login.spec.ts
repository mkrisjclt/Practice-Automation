import { LoginPage } from "../../pages/loginPom.page";
import { test, expect } from "../../classes/fixtures";

test("Login without page objects", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  await page.locator("#user-name").fill("standard_user");
  await page.locator("#password").fill("secret_sauce");
  await page.locator("#login-button").click();
  await expect(page.getByText("Products")).toBeVisible();
});

test("Invalid login without page objects", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  await page.locator("#user-name").fill("invalid_user");
  await page.locator("#password").fill("invalid_password");
  await page.locator("#login-button").click();
  await expect(
    page.getByText(
      "Epic sadface: Username and password do not match any user in this service",
    ),
  ).toBeVisible();
});

test("Login with valid credentials", async ({ pages, page }) => {
  await pages.loginPage.goto();
  await pages.loginPage.login("standard_user", "secret_sauce");
  await expect(page.getByText("Products")).toBeVisible();
});

test("Login with invalid credentials", async ({ pages, page }) => {
  await pages.loginPage.goto();
  await pages.loginPage.login("invalid_user", "invalid_password");
  await expect(
    page.getByText(
      "Epic sadface: Username and password do not match any user in this service",
    ),
  ).toBeVisible();
});

// #region POM tests
test('Negative test', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('wronguser', 'wrongpass');
  const error = await loginPage.getErrorMessage();
  expect(error).toContain('Epic sadface: Username and password do not match any user in this service');
});

// #region POM tests
test('Positive test', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
});
// #endregion
