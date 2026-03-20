import {test, expect} from "@playwright/test";

test('Table Headers test', async ({ page }) => {
    await page.goto('https://www.w3schools.com/html/html_tables.asp');
    const headers = page.locator('table th');
    const headerCount = await headers.count();
    let headerData = [];
    for (let i = 0; i < headerCount; i++) {
    headerData.push(await headers.nth(i).textContent());
    }
    console.log('Headers:', headerData);
});

test('table row test', async ({ page }) => {
    await page.goto('https://www.w3schools.com/html/html_tables.asp');
    const rows = page.locator('table#customers tr');
    const rowCount = await rows.count();
    for (let i = 0; i < rowCount; i++) {
    const row = rows.nth(i);
    const cells = row.locator('td');
    const cellCount = await cells.count();
    let rowData = [];
    for (let j = 0; j < cellCount; j++) {
        rowData.push(await cells.nth(j).textContent());
    }
    console.log(`Row ${i}:`, rowData);
    }
});

test('table cell test', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/challenging_dom');
    const editButton7 =  page.locator('table tr').filter({ hasText: 'Iuvaret7' }).locator('a', { hasText: 'edit' });
    const deleteButton7 =  page.locator('table tr', { hasText: 'Iuvaret7' }).locator('a', { hasText: 'delete' });
    await expect(editButton7).toBeVisible();
    await expect(deleteButton7).toBeVisible();
});



// Extract all "Lorem" column values (Iuvaret0, Apeirian1, Adipisci2, etc.)
test('extract all Lorem column values', async ({ page }) => {
    // Parameterized test for each Lorem value
    const expectedLorem = [
        "Iuvaret0",
        "Apeirian1",
        "Adipisci2",
        "Definiebas3",
        "Consequuntur4",
        "Phaedrum5",
    ];
    await page.goto('https://the-internet.herokuapp.com/challenging_dom');
    const rows = page.locator('table tbody tr');
    const rowCount = await rows.count();
    let loremValues: string[] = [];
    for (let i = 0; i < expectedLorem.length; i++) {
        const cell = rows.nth(i).locator('td').nth(i); // "Lorem" column is the first column
        const value = (await cell.textContent())?.trim();
        if (value) {
            loremValues.push(value);
        }
    }
    
    expect(loremValues.length).toBeGreaterThan(0);

    for (let j = 0; j < expectedLorem.length; j++) {
        expect(loremValues[j]).toMatch(expectedLorem[j]);
        console.log(loremValues[j] + " matches expected value: " + expectedLorem[j]);
    }
});


// for (const value of expectedLorem) {
//     test(`should find row with Lorem value: ${value}`, async ({ page }) => {
//         await page.goto('https://the-internet.herokuapp.com/challenging_dom');
//         const row = page.locator('table tbody tr').filter({ hasText: value });
//         await expect(row).toHaveCount(1);
//         const cell = row.locator('td').first();
//         await expect(cell).toHaveText(value);
//     });
// }