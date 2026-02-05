import {Given, When, Then} from '@cucumber/cucumber';
import {expect} from '@playwright/test';
import {CustomWorld} from '../support/custom-world';
import {ApplicationUrls} from "../support/application-urls";
import {Titles} from "../support/titles";

Given('I am on the login page', async function (this: CustomWorld) {
    await this.loginPage?.navigate();
    await expect(this.page).toHaveURL(process.env.BASE_URL! + ApplicationUrls.LOGIN);
});

When('I enter email {string} and password {string}', async function (this: CustomWorld, email: string, pass: string) {
    await this.loginPage?.login(email, pass);
});

When('I login with valid credentials', async function (this: CustomWorld) {
    await this.loginPage?.login(process.env.USER_EMAIL!, process.env.USER_PASS!);
});

Then('I should see a validation alert {string} in the email input', async function (this: CustomWorld, expectedMsg: string) {
    const actualMsg = await this.loginPage?.getEmailValidationMessage();
    expect(actualMsg).toContain(expectedMsg);
});

Then('I should see a validation alert {string} in the password input', async function (this: CustomWorld, expectedMsg: string) {
    const actualMsg = await this.loginPage?.getPasswordValidationMessage();
    expect(actualMsg).toContain(expectedMsg);
});

Then('the page should be accessible', async function (this: CustomWorld) {
    await this.loginPage?.checkAccessibility();
});

Then("The title and the subtitle should be visible and correct", async function (this: CustomWorld) {
    await expect(await this.loginPage?.getLoginPageTitle()).toHaveText(Titles.CHARGEFLOW_QA_CHALLENGE);
    await expect(await this.loginPage?.getLoginPageSubtitle()).toHaveText(Titles.SIGN_IN);
})

Then("The subtitle should be {string}", async function (this: CustomWorld, expectedMsg: string) {
    await expect(await this.loginPage?.getLoginPageSubtitle()).toHaveText(expectedMsg);
})

Then("I should see an error message", async function (this: CustomWorld) {
    await expect(await this.loginPage?.getLoginPageErrorMessage()).toHaveText("Invalid email or password\n");
})

Then("I should be redirected to the Dashboard page", async function (this: CustomWorld) {
    await expect(await this.dashboardPage?.getDashboardPageTitle()).toHaveText(Titles.DASHBOARD);
    expect(this.page.url()).toBe(process.env.BASE_URL! + ApplicationUrls.DASHBOARD);
})