import { test, expect } from '@playwright/test';
import path from 'path';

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

//Confirm output box and fields after submit
const outputBox = page.locator("//div[@id='output']//div[contains(@class,'border')]");
await expect(outputBox).toBeVisible();
const fullnameresult= page.locator("//div[@id='userName-wrapper']");
const emailresult= page.locator("//div[@id='userEmail-wrapper']");
const currentAddresult= page.locator("//div[@id='currentAddress-wrapper']");
const permanentAddresult= page.locator("//div[@id='permanentAddress-wrapper']");
await expect(fullnameresult).toBeVisible();
await expect(emailresult).toBeVisible();
await expect(currentAddresult).toBeVisible();
await expect(permanentAddresult).toBeVisible();
});

//Go to checkbox page
test('Checkbox', async ({ page }) => {
  await page.goto('https://demoqa.com/elements');

  const checkbox = page.locator("//a[contains(@class,'router-link') and @href='/checkbox']");
  await checkbox.waitFor({ state: 'visible' });
  await checkbox.click();

  await expect(page).toHaveURL('https://demoqa.com/checkbox');

  const expandtree = (label: string) =>
    page.locator(`//span[@title='${label}']/preceding-sibling::span[contains(@class,'rc-tree-switcher_close')]`);

  const checkbox2 = (label: string) =>
    page.locator(`//span[@title='${label}']/preceding-sibling::span[contains(@class,'rc-tree-checkbox')]`);

  async function expand(label: string) {
    const btn = expandtree(label);
    if (await btn.isVisible()) await btn.click();
  }

  async function check(label: string) {
    await checkbox2(label).click();
  }

  const resultbox = page.locator("#result .text-success");

  const expected: string[] = [];

  const treeMap: Record<string, string[]> = {
    Desktop: ["notes", "commands"],
    WorkSpace: ["react", "angular", "veu"],
    Office: ["public", "private", "classified", "general"],
    Documents: [
      "workspace", "react", "angular", "veu",
      "office", "public", "private", "classified", "general"
    ],
    Downloads: ["wordfile", "excelfile"],
    Home: [
      "desktop", "notes", "commands",
      "documents", "workspace", "react", "angular", "veu",
      "office", "public", "private", "classified", "general",
      "downloads", "wordfile", "excelfile"
    ]
  };

  function addParentIfAllChildrenSelected(parent: string, expectedArr: string[]) {
    if (!treeMap[parent]) return;
    const children = treeMap[parent];
    const allSelected = children.every(c => expectedArr.includes(c.toLowerCase()));
    if (allSelected && !expectedArr.includes(parent.toLowerCase())) {
      expectedArr.push(parent.toLowerCase());
    }
  }

  await expand("Home");
  await expand("Desktop");
  await expand("Documents");
  await expand("WorkSpace");
  await expand("Office");
  await expand("Downloads");

  //Desktop
  await check("Notes"); expected.push("notes");
  await check("Commands"); expected.push("commands");
  addParentIfAllChildrenSelected("Desktop", expected);

  //WorkSpace
  await check("React"); expected.push("react");
  await check("Angular"); expected.push("angular");
  await check("Veu"); expected.push("veu");
  addParentIfAllChildrenSelected("WorkSpace", expected);

  //Office
  await check("Public"); expected.push("public");
  await check("Private"); expected.push("private");
  await check("Classified"); expected.push("classified");
  await check("General"); expected.push("general");
  addParentIfAllChildrenSelected("Office", expected);

  //Documents (after WorkSpace + Office)
  addParentIfAllChildrenSelected("Documents", expected);

  //Downloads
  await check("Word File.doc"); expected.push("wordfile");
  await check("Excel File.doc"); expected.push("excelfile");
  addParentIfAllChildrenSelected("Downloads", expected);

  //Home (after Desktop + Documents + Downloads)
  addParentIfAllChildrenSelected("Home", expected);

  //Result
  const resultarray = (await resultbox.allInnerTexts())
    .map(x => x.trim().toLowerCase());

  expect(resultarray.sort()).toEqual(expected.sort());
});

//go to practice form
test('Practice Form', async ({ page }) => {
await page.goto('https://demoqa.com/automation-practice-form');

const formname=page.locator("//h1[text()='Practice Form']")
await expect(formname).toBeVisible()

//TextBox details
const firstName=page.locator("//input[@id='firstName']");
await firstName.fill("Sample");
const lastName=page.locator("//input[@id='lastName']");
await lastName.fill("Surname");
const email=page.locator("//input[@id='userEmail']");
await email.fill("Sample@sample.com");

const femalegen= page.locator("//input[@id='gender-radio-2']");
await femalegen.click();

const mobile=page.locator("//input[@id='userNumber']");
await mobile.fill("9123456789");

const bday= page.locator("//input[@id='dateOfBirthInput']")
await bday.fill('20 Mar 1995');
await page.keyboard.press('Enter');

//subjects
const subjects = ['Maths', 'Physics', 'Chemistry'];

for (const sub of subjects) {
    const input = page.locator('#subjectsInput');
    await input.click();
    await input.pressSequentially(sub);
    await page.locator(`div[id^="react-select-2-option"]:has-text("${sub}")`).click();
    await page.waitForTimeout(300);  // slower pacing if needed

}

//hobbies
const hobbies = [
    "hobbies-checkbox-1",  // Sports
    "hobbies-checkbox-2",  // Reading
    "hobbies-checkbox-3"   // Music
];

for (const hobby of hobbies) {
    await page.click(`label[for='${hobby}']`);
    await page.waitForTimeout(500);
}

//file upload
const filepath= path.join(__dirname,'./Mochi.png');

const upload = page.locator('#uploadPicture');

await upload.setInputFiles(filepath);

const currentAdd=page.locator("//textarea[@id='currentAddress']");
await currentAdd.fill("House 123, city1, country1");

//State and City
const state=page.locator("//input[@id='react-select-3-input']");
await state.pressSequentially('NCR'); 
await page.keyboard.press('Enter');


const city=page.locator("//input[@id='react-select-4-input']");
await city.pressSequentially('Delhi'); 
await page.keyboard.press('Enter'); 

//Submit
const submit=page.locator('#submit');
await submit.click();
const modal = page.locator('.modal-content');
await expect(modal).toBeVisible();
``


// Assert form
await page.waitForSelector('.modal-content');

await expect(page.locator('//td[text()="Student Name"]/following-sibling::td'))
  .toHaveText('Sample Surname');
await expect(page.locator('//td[text()="Student Email"]/following-sibling::td'))
  .toHaveText('Sample@sample.com');
await expect(page.locator('//td[text()="Gender"]/following-sibling::td'))
  .toHaveText('Female');
await expect(page.locator('//td[text()="Mobile"]/following-sibling::td'))
  .toHaveText('9123456789');
await expect(page.locator('//td[text()="Date of Birth"]/following-sibling::td'))
  .toHaveText('20 March,1995');
await expect(page.locator('//td[text()="Subjects"]/following-sibling::td'))
  .toHaveText('Maths, Physics, Chemistry');
await expect(page.locator('//td[text()="Hobbies"]/following-sibling::td'))
  .toHaveText('Sports, Reading, Music');
await expect(page.locator('//td[text()="Picture"]/following-sibling::td'))
  .toHaveText('Mochi.png');
await expect(page.locator('//td[text()="Address"]/following-sibling::td'))
  .toHaveText('House 123, city1, country1');
await expect(page.locator('//td[text()="State and City"]/following-sibling::td'))
  .toHaveText('NCR Delhi');

const closepage = page.locator('#closeLargeModal');
await closepage.scrollIntoViewIfNeeded();
await closepage.click({ timeout: 10000 }); //there is error on demoqa.com on page closing

});