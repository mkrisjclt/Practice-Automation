import { test, expect } from '@playwright/test';

//Pass Page
test('Passed', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
const username= page.locator("//input[@placeholder='Username' and @name='user-name'] | //*[@id='user-name'] ")
 await username.fill("standard_user")

 const password=page.locator("//input[@placeholder='Password' and @name='password'] | //*[@id='password']")
await password.fill("secret_sauce")

const loginbutton=page.locator("#login-button")
await loginbutton.click()

const product=page.locator("//span[@data-test='title']")
await expect(product).toBeVisible()
});


//Failed page
test('Failed', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
const username= page.locator("//input[@data-test='username']")
await username.fill('locked_out_user')

const password=page.locator("//input[@data-test='password']")
await password.fill("Password123")

const loginbutton=page.locator("#login-button")
await loginbutton.click()

const errormessage=page.locator("//button[@class='error-button']")
await expect(errormessage).toBeVisible()
});
