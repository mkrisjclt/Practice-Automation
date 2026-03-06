# Handling Multiple Locators in Playwright: Lists, Grids, and Tables

## Introduction

When testing web applications, you often need to interact with multiple similar elements, such as items in a list, rows in a table, or cells in a grid. Playwright provides powerful APIs to handle these scenarios efficiently.

---

## Locating Multiple Elements

Use `locator()` to target multiple elements. Playwright locators are always evaluated fresh, so you can interact with dynamic lists and tables easily.

### Example: Selecting All Items in a List

```typescript
const items = page.locator('.list-item');
const count = await items.count();
for (let i = 0; i < count; i++) {
  const text = await items.nth(i).textContent();
  console.log(`Item ${i}: ${text}`);
}
```

---

## Interacting with Table Rows and Cells

### Example: Looping Through Table Rows

```typescript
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
```
---
### Example: Extracting Table Headers Rows
```typescript
const headers = page.locator('table th');
const headerCount = await headers.count();
let headerData = [];
for (let i = 0; i < headerCount; i++) {
  headerData.push(await headers.nth(i).textContent());
}
console.log('Headers:', headerData);
```
---

### Example: Selecting a Specific Column
```typescript
// Get all cells from the second column (index 1)
const columnCells = page.locator('table tr td:nth-child(2)');
const colCount = await columnCells.count();
for (let i = 0; i < colCount; i++) {
  console.log(`Row ${i} - Col 2:`, await columnCells.nth(i).textContent());
}
```

---

### Example: Clicking a Cell by Row and Column
```typescript
// Click the cell at row 3, column 2 (0-based index)
await page.locator('table tr').nth(3).locator('td').nth(1).click();
```

## Filtering and Interacting with Specific Elements

You can filter locators using `.filter()` or by chaining methods:

```typescript
// Click the button in the row containing 'John Doe'
await page.locator('table tr').filter({ hasText: 'John Doe' }).locator('button').click();
```

---

## Best Practices

- Use descriptive selectors (classes, data attributes) for stability.
- Use `.nth(index)` to access specific elements.
- Use `.allTextContents()` to get all texts at once.
- Use `.first()`, `.last()`, `.filter()` for more control.

---

## Example: Asserting All Items in a List

```typescript
const items = page.locator('.product');
const texts = await items.allTextContents();
expect(texts).toContain('Product 1');
expect(texts.length).toBeGreaterThan(0);
```

---

## Conclusion

Playwright's locator API makes it easy to work with multiple elements, whether in lists, grids, or tables. Use the provided methods to iterate, filter, and interact with collections of elements efficiently.

---

## References
- [Playwright Locators](https://playwright.dev/docs/locators)
- [Playwright API Reference](https://playwright.dev/docs/api/class-locator)
