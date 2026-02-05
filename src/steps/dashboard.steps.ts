import {Given, Then, When} from '@cucumber/cucumber';
import {expect} from '@playwright/test';
import {CustomWorld} from '../support/custom-world';
import {ApplicationUrls} from "../support/application-urls";
import {Titles} from "../support/titles";

Given("I'm on the dashboard page after I logged in successfully", async function (this: CustomWorld) {
    await this.loginPage?.navigate();
    await expect(this.page).toHaveURL(process.env.BASE_URL! + ApplicationUrls.LOGIN);

    await this.loginPage?.login(process.env.USER_EMAIL!, process.env.USER_PASS!);
    await expect(this.page).toHaveURL(process.env.BASE_URL! + ApplicationUrls.DASHBOARD);
});

Then("the dashboard title should be visible and matched", async function (this: CustomWorld) {
    await expect(await this.dashboardPage?.getDashboardPageTitle()).toBeVisible();
    await expect(await this.dashboardPage?.getDashboardPageTitle()).toHaveText(Titles.DASHBOARD)
});

Then("the welcome message should contain the user email", async function (this: CustomWorld) {
    await expect(await this.dashboardPage?.getWelcomeMessage()).toHaveText(`Welcome, ${process.env.USER_EMAIL!}`)
});

Then("the number of cards should be {int}", async function (this: CustomWorld, number: number) {
    await expect(await this.dashboardPage!.getListOfCards()).toHaveCount(number);
});

Then("cards titles should be either {string} or {string}", async function (this: CustomWorld, expectedTitle1: string, expectedTitle2: string) {
    expect(await this.dashboardPage!.getCardsTitles()).toContain(expectedTitle1);
    expect(await this.dashboardPage!.getCardsTitles()).toContain(expectedTitle2);
});

When("I click on the logout button", async function (this: CustomWorld) {
    await this.dashboardPage!.clickOnLogout();
});

When("I click on the items button", async function (this: CustomWorld) {
    await this.dashboardPage!.clickOnItems();
});


Then("I navigate back to the login page", async function (this: CustomWorld) {
    await expect(this.page).toHaveURL(process.env.BASE_URL! + ApplicationUrls.LOGIN);
})

Then("I navigate to the items page", async function (this: CustomWorld) {
    await expect(this.page).toHaveURL(process.env.BASE_URL! + ApplicationUrls.ITEMS);
})
