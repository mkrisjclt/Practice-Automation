import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
const username= page.locator("//input[@placeholder='Username' and @name='user-name'] | //*[@id='user-name'] ")
 await username.fill("Sampleuser")

 const password=page.locator("//input[@placeholder='Password' and @name='password'] | //*[@id='password']")
await password.fill("Password123")

const loginbutton=page.locator("#login-button")
await loginbutton.click()
});

test('get started link', async ({ page }) => {
  await page.goto('https://qa.jclttime.com/login');
const username= page.locator("//input[@formcontrolname='username']")
await username.fill('support1@jclttime.com')

const password=page.locator("//input[@formcontrolname='password']")
await password.fill("Password123")

const loginbutton=page.locator(".atlas-button")
await loginbutton.click()
});
