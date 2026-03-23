import { Page, expect } from '@playwright/test';
import path from 'path';

export class Fillform {

    constructor(private page: Page) {}

    // ✅ Getters for all locators
    get formHeader() { return this.page.locator("//h1[text()='Practice Form']"); }
    get firstName() { return this.page.locator("#firstName"); }
    get lastName() { return this.page.locator("#lastName"); }
    get email() { return this.page.locator("#userEmail"); }
    get femaleGender() { return this.page.locator("#gender-radio-2"); }
    get mobile() { return this.page.locator("#userNumber"); }
    get birthDate() { return this.page.locator("#dateOfBirthInput"); }
    get subjectsInput() { return this.page.locator("#subjectsInput"); }
    get upload() { return this.page.locator("#uploadPicture"); }
    get address() { return this.page.locator("#currentAddress"); }
    get state() { return this.page.locator("#react-select-3-input"); }
    get city() { return this.page.locator("#react-select-4-input"); }
    get submitBtn() { return this.page.locator("#submit"); }
    get modal() { return this.page.locator(".modal-content"); }

    async open() {
        await this.page.goto('https://demoqa.com/automation-practice-form');
        await expect(this.formHeader).toBeVisible();
    }

    async fillBasicInfo() {
        await this.firstName.fill("Sample");
        await this.lastName.fill("Surname");
        await this.email.fill("Sample@sample.com");
        await this.femaleGender.click();
        await this.mobile.fill("9123456789");
    }

    async setBirthDate() {
        await this.birthDate.fill('20 Mar 1995');
        await this.page.keyboard.press('Enter');
    }

    async selectSubjects(subjects: string[]) {
        for (const sub of subjects) {
            await this.subjectsInput.click();
            await this.subjectsInput.pressSequentially(sub);
            await this.page.locator(`div[id^="react-select-2-option"]:has-text("${sub}")`).click();
            await this.page.waitForTimeout(300);
        }
    }

    async selectHobbies() {
        const hobbies = [
            "hobbies-checkbox-1",
            "hobbies-checkbox-2",
            "hobbies-checkbox-3"
        ];

        for (const hobby of hobbies) {
            await this.page.click(`label[for='${hobby}']`);
            await this.page.waitForTimeout(500);
        }
    }

    async uploadPicture() {
        await this.upload.setInputFiles('tests/Mochi.png');
    }

    async fillAddress() {
        await this.address.fill("House 123, city1, country1");
    }

    async selectStateCity() {
        await this.state.pressSequentially("NCR");
        await this.page.keyboard.press("Enter");

        await this.city.pressSequentially("Delhi");
        await this.page.keyboard.press("Enter");
    }

    async submitForm() {
        await this.submitBtn.click();
        await expect(this.modal).toBeVisible();
    }

    // Check result
    async assertSubmittedData() {
        await expect(this.page.locator('//td[text()="Student Name"]/following-sibling::td'))
            .toHaveText('Sample Surname');

        await expect(this.page.locator('//td[text()="Student Email"]/following-sibling::td'))
            .toHaveText('Sample@sample.com');

        await expect(this.page.locator('//td[text()="Gender"]/following-sibling::td'))
            .toHaveText('Female');

        await expect(this.page.locator('//td[text()="Mobile"]/following-sibling::td'))
            .toHaveText('9123456789');

        await expect(this.page.locator('//td[text()="Date of Birth"]/following-sibling::td'))
            .toHaveText('20 March,1995');

        await expect(this.page.locator('//td[text()="Subjects"]/following-sibling::td'))
            .toHaveText('Maths, Physics, Chemistry');

        await expect(this.page.locator('//td[text()="Hobbies"]/following-sibling::td'))
            .toHaveText('Sports, Reading, Music');

        await expect(this.page.locator('//td[text()="Picture"]/following-sibling::td'))
            .toHaveText('Mochi.png');

        await expect(this.page.locator('//td[text()="Address"]/following-sibling::td'))
            .toHaveText('House 123, city1, country1');

        await expect(this.page.locator('//td[text()="State and City"]/following-sibling::td'))
            .toHaveText('NCR Delhi');
    }

    // ✅ ✅ This was also missing — now fixed
    async closeModal() {
        const closeButton = this.page.locator("#closeLargeModal");
        await closeButton.scrollIntoViewIfNeeded();
        await closeButton.click({ timeout: 10000 });
    }
}