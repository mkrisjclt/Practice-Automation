# TypeScript Learning: Operators, Typed Helpers, and Object Locating


## 1. Operators and Operands

Operators are special symbols or keywords in TypeScript (and JavaScript) that perform operations on operands (values or variables). Common types include:

- **Arithmetic Operators**: `+`, `-`, `*`, `/`, `%`, `++`, `--`
  - Examples:
    - `let sum = a + b;`
    - `let diff = 10 - 3; // 7`
    - `let product = 4 * 2; // 8`
    - `let quotient = 20 / 4; // 5`
    - `let remainder = 7 % 3; // 1`
    - `let counter = 0; counter++; // 1`
- **Assignment Operators**: `=`, `+=`, `-=`, `*=`, `/=`, `%=`
  - Examples:
    - `let x = 10;`
    - `x += 5; // x = 15`
    - `x -= 3; // x = 12`
    - `x *= 2; // x = 24`
    - `x /= 4; // x = 6`
    - `x %= 5; // x = 1`
- **Comparison Operators**: `==`, `===`, `!=`, `!==`, `>`, `<`, `>=`, `<=`
  - Examples:
    - `if (a === b) { ... }`
    - `5 > 3 // true`
    - `10 <= 10 // true`
    - `"5" == 5 // true` (loose equality)
    - `"5" === 5 // false` (strict equality)
- **Logical Operators**: `&&`, `||`, `!`
  - Examples:
    - `if (isActive && isAdmin) { ... }`
    - `if (user || guest) { ... }`
    - `if (!isComplete) { ... }`
- **Bitwise Operators**: `&`, `|`, `^`, `~`, `<<`, `>>`, `>>>`
  - Examples:
    - `5 & 1 // 1`
    - `5 | 1 // 5`
    - `5 ^ 1 // 4`
    - `~5 // -6`
    - `5 << 1 // 10`
    - `5 >> 1 // 2`
- **Ternary Operator**: `condition ? expr1 : expr2`
  - Examples:
    - `let result = age >= 18 ? 'Adult' : 'Minor';`
    - `let color = isDark ? 'black' : 'white';`

Operands are the values or variables on which operators act.

---


## 2. Simple Typed Helpers

Typed helpers are utility functions that leverage TypeScript's type system to ensure type safety and clarity. Examples:

```typescript
// A typed function to add two numbers
type AddFn = (a: number, b: number) => number;
const add: AddFn = (a, b) => a + b;

// A helper to check if a value is a string
function isString(value: unknown): value is string {
  return typeof value === 'string';
}

// A generic helper to get the first element of an array
type FirstElement<T> = (arr: T[]) => T | undefined;
const first: FirstElement<any> = arr => arr[0];

// A helper to safely access a property
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

// A helper to check if a value is a number
function isNumber(value: unknown): value is number {
  return typeof value === 'number';
}

// A helper to filter out null or undefined values from an array
function notNull<T>(value: T | null | undefined): value is T {
  return value !== null && value !== undefined;
}

// Usage examples:
const arr = [1, 2, null, 4, undefined];
const filtered = arr.filter(notNull); // [1, 2, 4]
```

---


## 3. Object Locating: CSS and XPath

When working with web automation (e.g., Playwright, Selenium), locating elements is crucial. Two common strategies are:

### CSS Selectors
- Select elements based on their styles, classes, IDs, or attributes.
- Examples:
  - `div.className` (selects all divs with class `className`)
  - `#elementId` (selects the element with id `elementId`)
  - `input[type="text"]` (selects all text input fields)
  - `ul > li.active` (selects all `li` elements with class `active` that are direct children of a `ul`)
  - `a[href^="https"]` (selects all anchor tags with href starting with 'https')
  - `form input:focus` (selects focused input inside a form)
  - `table tr:nth-child(2)` (selects the second row in a table)

**Playwright Examples:**
```typescript
await page.locator('button.submit').click();
await page.locator('#loginForm input[type="password"]').fill('secret');
await page.locator('ul > li.active').first().click();
```

### XPath
- Select elements based on their XML path in the DOM tree.
- Examples:
  - `//button[@type='submit']` (selects all button elements with type submit)
  - `//div[contains(@class, 'active')]` (selects all divs with class containing 'active')
  - `//ul/li[1]` (selects the first li in every ul)
  - `//input[@name='email']` (selects input with name 'email')
  - `//a[starts-with(@href, 'https')]` (selects anchor tags with href starting with 'https')
  - `//table//tr[position() mod 2 = 1]` (selects odd rows in a table)
  - `//*[@id='main']//span[text()='Hello']` (selects span with text 'Hello' inside element with id 'main')

**Playwright Examples:**
```typescript
await page.locator('//button[text()="Submit"]').click();
await page.locator('//input[@placeholder="Search"]');
await page.locator('//ul/li[1]').click();
```

---

## Summary
- Operators perform actions on operands, with many types and use cases.
- Typed helpers make code safer and clearer in TypeScript, and can be customized for many scenarios.
- CSS and XPath are essential for locating elements in web automation, and mastering selectors improves test reliability and maintainability.
