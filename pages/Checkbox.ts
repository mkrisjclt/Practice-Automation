
import { Page, expect } from '@playwright/test';

export class CheckboxPage {
  readonly page: Page;

  readonly checkboxMenu;
  readonly resultBox;

  constructor(page: Page) {
    this.page = page;

    this.checkboxMenu = page.locator("//a[@href='/checkbox']");
    this.resultBox = page.locator("#result .text-success");
  }

  async goto() {
    await this.page.goto("https://demoqa.com/elements");
  }

  async openCheckboxPage() {
    await this.checkboxMenu.waitFor({ state: "visible" });
    await this.checkboxMenu.click();
    await expect(this.page).toHaveURL("https://demoqa.com/checkbox");
  }

  expandBtn(label: string) {
    return this.page.locator(
      `//span[@title='${label}']/preceding-sibling::span[contains(@class,'rc-tree-switcher_close')]`
    );
  }

  checkbox(label: string) {
    return this.page.locator(
      `//span[@title='${label}']/preceding-sibling::span[contains(@class,'rc-tree-checkbox')]`
    );
  }

  async expand(label: string) {
    const btn = this.expandBtn(label);
    if (await btn.isVisible()) {
      await btn.click();
    }
  }

  async select(label: string) {
    await this.checkbox(label).click();
  }

  treeMap: Record<string, string[]> = {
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

  addParentIfAllChildrenSelected(parent: string, expectedArr: string[]) {
    const children = this.treeMap[parent];
    if (!children) return;

    const allSelected = children.every(c =>
      expectedArr.includes(c.toLowerCase())
    );

    if (allSelected && !expectedArr.includes(parent.toLowerCase())) {
      expectedArr.push(parent.toLowerCase());
    }
  }

  async validate(expected: string[]) {
    const resultArray = (await this.resultBox.allInnerTexts()).map(x =>
      x.trim().toLowerCase()
    );

    expect(resultArray.sort()).toEqual(expected.sort());
  }
}
