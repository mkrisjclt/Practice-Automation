import { test } from '@playwright/test';
import { MainPage } from '../pages/MainPage';
import { TextBoxPage } from '../pages/TextBoxPage';
import { CheckboxPage } from '../pages/Checkbox';
import { Fillform } from '../pages/Fillform';

import path from 'path';

test('Main Page', async ({ page }) => {
 
const mainPage = new MainPage(page);
  const textBoxPage = new TextBoxPage(page);

  await mainPage.goto();
  await mainPage.openElementsPage();

  await textBoxPage.openTextBoxPage();

  await textBoxPage.fillForm(
    "Sample Name",
    "Sample@sample.com",
    "House 123, city1, country1",
    "House 234, city2, country2"
  );

  await textBoxPage.verifyOutputVisible();

});

//Go to checkbox page

test('Checkbox', async ({ page }) => {
  const checkboxPage = new CheckboxPage(page);

  await checkboxPage.goto();
  await checkboxPage.openCheckboxPage();

  await checkboxPage.expand("Home");
  await checkboxPage.expand("Desktop");
  await checkboxPage.expand("Documents");
  await checkboxPage.expand("WorkSpace");
  await checkboxPage.expand("Office");
  await checkboxPage.expand("Downloads");

  const expected: string[] = [];

  // Desktop
  await checkboxPage.select("Notes"); expected.push("notes");
  await checkboxPage.select("Commands"); expected.push("commands");
  checkboxPage.addParentIfAllChildrenSelected("Desktop", expected);

  // Workspace
  await checkboxPage.select("React"); expected.push("react");
  await checkboxPage.select("Angular"); expected.push("angular");
  await checkboxPage.select("Veu"); expected.push("veu");
  checkboxPage.addParentIfAllChildrenSelected("WorkSpace", expected);

  // Office
  await checkboxPage.select("Public"); expected.push("public");
  await checkboxPage.select("Private"); expected.push("private");
  await checkboxPage.select("Classified"); expected.push("classified");
  await checkboxPage.select("General"); expected.push("general");
  checkboxPage.addParentIfAllChildrenSelected("Office", expected);

  // Documents
  checkboxPage.addParentIfAllChildrenSelected("Documents", expected);

  // Downloads
  await checkboxPage.select("Word File.doc"); expected.push("wordfile");
  await checkboxPage.select("Excel File.doc"); expected.push("excelfile");
  checkboxPage.addParentIfAllChildrenSelected("Downloads", expected);

  // Home
  checkboxPage.addParentIfAllChildrenSelected("Home", expected);

  await checkboxPage.validate(expected);
});

//Fill form page


test('Fill Form', async ({ page }) => {

    const form = new Fillform(page);

    await form.open();
    await form.fillBasicInfo();
    await form.setBirthDate();

    await form.selectSubjects(['Maths', 'Physics', 'Chemistry']);
    await form.selectHobbies();

    await form.uploadPicture();
    await form.fillAddress();
    await form.selectStateCity();

    await form.submitForm();

    await form.assertSubmittedData();

    await form.closeModal(); // demoqa sometimes fails to close, timeout handled
});