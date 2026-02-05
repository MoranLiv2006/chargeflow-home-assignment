import {Page, expect, Locator} from '@playwright/test';

import AxeBuilder from '@axe-core/playwright';
import BasePage from "./base.page";
import {ApplicationUrls} from "../support/application-urls"; // Bonus: Accessibility

export class LoginPage extends BasePage {
    private readonly title: Locator;
    private readonly subTitle: Locator;
    private readonly emailInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginBtn: Locator;
    private readonly errorMessage: Locator;

    constructor(page: Page) {
        super(page);
        this.title = this.page.getByRole("heading", {level: 1})
        this.subTitle = this.page.locator(".login-subtitle")
        this.emailInput = this.page.locator('input[type="email"]');
        this.passwordInput = this.page.locator('input[type="password"]');
        this.loginBtn = this.page.getByRole("button", {name: "Sign in"});
        this.errorMessage = this.page.getByRole("alert");
    }

    async navigate() {
        await this.open(ApplicationUrls.LOGIN);
    }

    async login(email: string, pass: string) {
        await this.typeText(this.emailInput, email);
        await this.typeText(this.passwordInput, pass);
        await this.clickOnElement(this.loginBtn);
    }

    async getLoginPageTitle() {
        return this.title;
    }

    async getLoginPageSubtitle() {
        return this.subTitle;
    }

    async getLoginPageErrorMessage() {
        return this.errorMessage;
    }

    async getEmailValidationMessage(): Promise<string> {
        return await this.getValidationMessage(this.emailInput);
    }

    async getPasswordValidationMessage(): Promise<string> {
        return await this.getValidationMessage(this.passwordInput);
    }


    async checkAccessibility() {
        const results = await new AxeBuilder({page: this.page}).analyze();

        const seriousViolations = results.violations.filter(
            v => v.impact === 'critical' || v.impact === 'serious'
        );

        if (seriousViolations.length > 0) {
            console.error('Accessibility violations:', seriousViolations);
        }

        expect(seriousViolations).toEqual([]);
    }

}