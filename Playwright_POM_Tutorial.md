# Playwright Page Object Model (POM) Tutorial

## Introduction

The Page Object Model (POM) is a design pattern that enhances test maintenance and reduces code duplication by creating an object repository for web UI elements. Playwright, a popular end-to-end testing framework, supports POM to help you write clean, maintainable, and scalable test code.

---

## What is the Page Object Model?

POM is a way to model web pages as classes in your test code. Each page class encapsulates the selectors and actions that can be performed on that page. This abstraction makes your tests more readable and easier to maintain.

**Benefits:**
- Separation of test logic and page structure
- Reusability of page methods
- Easier maintenance when UI changes

---

## Setting Up Playwright with POM

1. **Install Playwright** (if not already):
   ```bash
   npm install -D @playwright/test
   npx playwright install
   ```

2. **Project Structure Example:**
   ```
   /pages
     login.page.ts
     dashboard.page.ts
   /tests
     login.spec.ts
   ```

---

## Creating a Page Object

Let's create a simple `LoginPage` class in `pages/login.page.ts`:

```typescript
import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('https://example.com/login');
  }

  async login(username: string, password: string) {
    await this.page.fill('#username', username);
    await this.page.fill('#password', password);
    await this.page.click('button[type="submit"]');
  }

  async getErrorMessage() {
    return this.page.textContent('.error-message');
  }
}
```

---

## Using the Page Object in a Test

Example test in `tests/login.spec.ts`:

```typescript
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

test('should show error for invalid login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('wronguser', 'wrongpass');
  const error = await loginPage.getErrorMessage();
  expect(error).toContain('Invalid credentials');
});
```

---

## Best Practices

- **Keep selectors private**: Expose only methods for actions/assertions.
- **One class per page/component**: Organize by logical UI boundaries.
- **Avoid test logic in page objects**: Keep assertions in tests, not in page classes.
- **Reuse page objects**: Use the same page object in multiple tests.

---

## Conclusion

Using the Page Object Model with Playwright leads to cleaner, more maintainable, and scalable test code. As your application grows, POM will help you manage complexity and keep your tests robust.

---

## References
- [Playwright Official Docs](https://playwright.dev/docs/pom)
- [Page Object Model Pattern](https://martinfowler.com/bliki/PageObject.html)
