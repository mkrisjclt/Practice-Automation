import { test, expect } from '@playwright/test';

test('Main Page', async ({ page }) => {
  await page.goto('https://demoqa.com/'); 
const maintitle=page.locator("//img[contains(@src, 'Toolsqa')]");
//Go to Elements
const elementspage=page.locator("//a[contains(@href, '/elements')]");
await elementspage.waitFor({state: 'visible'});
await elementspage.click();

//Go to Textbox
const textbox= page.locator("//a[contains(@class,'router-link') and @href='/text-box']");
await textbox.waitFor({state: 'visible'});
await textbox.click();

//TextBox details
const fullname=page.locator("//input[@id='userName']");
await fullname.fill("Sample Name");
const email=page.locator("//input[@id='userEmail']");
await email.fill("Sample@sample.com");
const currentAdd=page.locator("//textarea[@id='currentAddress']");
await currentAdd.fill("House 123, city1, country1");
const permanentAdd=page.locator("//textarea[@id='permanentAddress']");
await permanentAdd.fill("House 234, city2, country2");
//submit
const submit=page.locator("//button[@class='btn btn-primary']");
await submit.click();
//Confirm results after submit
const outputBox = page.locator("//div[@id='output']//div[contains(@class,'border')]");
await expect(outputBox).toBeVisible();
})

//Go to checkbox
test('Checkbox', async ({ page }) => {
await page.goto('https://demoqa.com/elements')
const checkbox= page.locator("//a[contains(@class,'router-link') and @href='/checkbox']");
await checkbox.waitFor({state: 'visible'});
await checkbox.click(); 

await expect(page).toHaveURL('https://demoqa.com/checkbox'); 

})