import { Locator, Page, expect } from '@playwright/test';

export default abstract class BaseComponent {
    protected readonly page: Page;
    protected readonly root: Locator;

    constructor(page: Page, root: Locator) {
        this.page = page;
        this.root = root;
    }

    async expectContainsText(locator: Locator, text: string) {
        await expect(locator).toContainText(text);
    }

    async getText(locator: Locator): Promise<string> {
        return locator.innerText();
    }

    async click(locator: Locator) {
        await locator.click();
    }
}