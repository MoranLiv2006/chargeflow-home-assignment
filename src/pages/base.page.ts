import {Page, expect, Locator} from '@playwright/test';

export default abstract class BasePage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async open(path: string) {
        const baseUrl = process.env.BASE_URL || 'https://qa-automation-assignment.chargeflow.io';
        const fullUrl = path.startsWith('http') ? path : `${baseUrl}${path}`;
        await this.page.goto(fullUrl);
    }

    async clickOnElement(locator: Locator) {
        await expect(locator).toBeVisible();
        await locator.click();
    }


    async typeText(locator: Locator, text: string) {
        await locator.fill(text);
    }

    async getValidationMessage(locator: Locator) {
        return await locator.evaluate((node: HTMLInputElement) => node.validationMessage);
    }
}