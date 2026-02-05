import { Before, After, BeforeAll, AfterAll, Status } from '@cucumber/cucumber';
import { chromium, Browser } from '@playwright/test';
import { CustomWorld } from './custom-world';
import dotenv from 'dotenv';

dotenv.config();

let browser: Browser;

BeforeAll(async function () {
    browser = await chromium.launch({ headless: process.env.HEADLESS === 'true' });
});

Before(async function (this: CustomWorld) {
    this.context = await browser.newContext();
    const page = await this.context.newPage();
    this.init(page);
});

After(async function (this: CustomWorld, scenario) {
    if (scenario.result?.status === Status.FAILED) {
        const img = await this.page?.screenshot({ path: `test-results/${scenario.pickle.name}.png` });
        if (img) this.attach(img, 'image/png');
    }
    await this.page?.close();
    await this.context?.close();
});

AfterAll(async function () {
    await browser.close();
});