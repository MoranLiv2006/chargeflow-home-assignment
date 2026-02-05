// // import {When, Then, Given} from '@cucumber/cucumber';
// // import {expect} from '@playwright/test';
// // import {CustomWorld} from '../support/custom-world';
// // import {DashboardPage} from '../pages/dashboard.page';
// // import {ApplicationUrls} from "../support/application-urls";
// // import {Titles} from "../support/titles"
// //
// // Given("I am on the items page", async function (this: CustomWorld) {
// //     await this.loginPage?.navigate();
// //     await this.loginPage?.login(process.env.USER_EMAIL!, process.env.USER_PASS!);
// //     await this.navigator.navigateToItems();
// //     await expect(this.page!).toHaveURL(process.env.BASE_URL! + ApplicationUrls.ITEMS);
// //     expect(await this.itemsPage.getItemsPageTitle()).toBe(Titles.ITEMS);
// // })
// //
// // Then("I should see 5 items in the list", async function (this: CustomWorld) {
// //     expect(await this.itemsPage.getItemsCount()).toEqual(5);
// // })
// //
// // When("Click on one of the rows", async function (this: CustomWorld) {
// //     // for (let i = 0; i < await this.itemsPage.getItemsCount(); i++) {
// //     await this.itemsPage.clickOnOneOfTheItems(0);
// //     console.log(await this.dialog.getAllItemValues())
// //     // }
// // })
// // // When("I click on each item row", async function (this: CustomWorld) {
// // //     const itemsCount = await this.itemsPage.getItemsCount();
// // //
// // //     for (let i = 0; i < itemsCount; i++) {
// // //         await this.itemsPage.clickOnOneOfTheItems(i);
// // //         this.selectedItem = await this.itemsPage.getItemDataByIndex(i);
// // //     }
// // // })
// // // Then("a details dialog should be opened", async function (this: CustomWorld) {
// // //     await expect(this.dialog.getDialogTitle()).toBeVisible();
// // // });
// //
// // Then("I should get all the values from a row", async function (this: CustomWorld) {
// //     let ddd = this.itemsPage.getRowData(0)
// //     console.log(await ddd);
// // })
//
// import { When, Then, Given } from '@cucumber/cucumber';
// import { expect } from '@playwright/test';
// import { CustomWorld } from '../support/custom-world';
//
// Given('I navigate to the Items page', async function (this: CustomWorld) {
//     await this.itemsPage.open();
// });
//
// Then('the items title should be {string}', async function (this: CustomWorld, title: string) {
//     await this.itemsPage.expectItemsTitleToBe(title);
// });
//
// Then('the number of rows should be {int}', async function (this: CustomWorld, count: number) {
//     await this.itemsPage.expectNumberOfRows(count);
// });
//
// Then('all rows should have ID, title, amount, and status', async function (this: CustomWorld) {
//     await this.itemsPage.expectAllRowsHaveFields();
// });
//
// Then('all item IDs should start with {string}', async function (this: CustomWorld, prefix: string) {
//     await this.itemsPage.expectAllIdsStartWith(prefix);
// });
//
// Then('all status badges should be valid {string[]}', async function (this: CustomWorld, validStatuses: string[]) {
//     await this.itemsPage.expectValidStatusBadges(validStatuses);
// });
//
// Then('all amounts should be formatted as currency', async function (this: CustomWorld) {
//     await this.itemsPage.expectAmountsAreCurrency();
// });
//
// When('I open the dialog for the first item', async function (this: CustomWorld) {
//     await this.itemsPage.openDialogForRow(0);
// });
//
// Then('the dialog should show the correct ID, title, amount, and status', async function (this: CustomWorld) {
//     const rowData = await this.itemsPage.getRowDataByIndex(0);
//     const dialogData = await this.itemsPage.dialog.getItemData();
//
//     expect(dialogData.title).toBe(rowData.title);
//     expect(dialogData.status).toBe(rowData.status);
//     expect(dialogData.amount).toBe(rowData.amount);
// });
//
// When('I close the dialog', async function (this: CustomWorld) {
//     await this.itemsPage.dialog.close();
// });
//
// // Then('the dialog should be closed', async function (this: CustomWorld) {
// //     await expect(this.itemsPage.dialog.root).toHaveCount(0);
// // });

import {Then, When} from "@cucumber/cucumber";
import {CustomWorld} from "../support/custom-world";
import {expect} from "@playwright/test";
import {Titles} from "../support/titles";
import {Buttons} from "../support/buttons";

Then("the items page title is visible and correct", async function (this: CustomWorld) {
    await expect(await this.itemsPage?.getItemsPageTitle()).toHaveText(Titles.ITEMS)
});

Then("the number of rows should be {int}", async function (this: CustomWorld, expectedRows: number) {
    await expect(await this.itemsPage?.getItemRows()).toHaveCount(expectedRows)
});

Then("the items table is visible", async function (this: CustomWorld) {
    await expect((await this.itemsPage!.getItemRows()).first()).toBeVisible();
});

Then("all rows should have ID, title, amount, and status", async function (this: CustomWorld) {
    for (let i = 0; i < await (await this.itemsPage.getItemRows()).count(); i++) {
        await expect(this.itemsPage!.itemIds.nth(i)).toBeVisible();
        await expect(this.itemsPage!.itemTitles.nth(i)).toBeVisible();
        await expect(this.itemsPage!.itemAmounts.nth(i)).toBeVisible();
        await expect(this.itemsPage!.itemStatusBadges.nth(i)).toBeVisible();
    }
});

Then("all item IDs should start with {string}", async function (this: CustomWorld, expectedPrefix: string) {
    for (let i = 0; i < await (await this.itemsPage.getItemRows()).count(); i++) {
        expect(await this.itemsPage!.itemIds.nth(i).textContent()).toContain(expectedPrefix);
    }
});

Then("all status badges should be valid", async function (this: CustomWorld) {
    for (let i = 0; i < await (await this.itemsPage.getItemRows()).count(); i++) {
        let ss = ["New", "Reviewed"];
        expect(ss).toContain((await this.itemsPage.itemStatusBadges.nth(i).innerText()).trim());
    }
});

When("I click on the first item from the items list", async function (this: CustomWorld) {
        this.firstItemData = {
            id: (await this.itemsPage.itemIds.first().innerText()).trim(),
            title: (await this.itemsPage.itemTitles.first().innerText()).trim(),
            amount: (await this.itemsPage.itemAmounts.first().innerText()).trim(),
            status: (await this.itemsPage.itemStatusBadges.first().innerText()).trim(),
        };
        await this.itemsPage?.clickOnTheFirstItemRow();
    }
);

Then('a dialog should be open', async function (this: CustomWorld) {
    await expect(await this.itemsPage?.dialog.getDialogTitle()).toBeVisible();
    expect(await this.itemsPage?.dialog.getDialogTitle()).not.toBe("");
});

Then(
    'the dialog should show the correct title, amount, and status',
    async function (this: CustomWorld) {
        let dialogValues = await this.itemsPage?.dialog.getItemData();

        expect(dialogValues.title).toBe(this.firstItemData!.title);
        expect(dialogValues.amount).toBe(this.firstItemData!.amount);
        expect(dialogValues.status).toBe(this.firstItemData!.status);
    }
);

When('I click on the {string} button', async function (
    this: CustomWorld,
    buttonName: string
) {
    switch (buttonName) {
        case Buttons.CLOSE:
            await this.itemsPage.dialog!.close();
            break;

        case Buttons.MARK_AS_REVIEWED:
            await this.itemsPage.dialog!.markAsReviewed();
            break;

        default:
            throw new Error(`Unsupported button: ${buttonName}`);
    }
});

Then("the dialog should be closed", async function (this: CustomWorld) {
    await expect(await this.itemsPage?.dialog.getDialogTitle()).not.toBeVisible();
});


Then('the status should change to {string}', async function (this: CustomWorld, expectedStatus: string) {
    await expect(await this.itemsPage?.dialog.getStatus()).toHaveText(expectedStatus);
});

Then('the {string} button should not be visible', async function (this: CustomWorld, buttonName: string) {
        if (buttonName !== Buttons.MARK_AS_REVIEWED) {
            throw new Error(`Unsupported button: ${buttonName}`);
        }
        await expect(await this.itemsPage?.dialog.getMarkAsReviewedButton()).not.toBeVisible();
    }
);

Then('the status of the first item should be {string}', async function (this: CustomWorld, expectedStatus: string) {
        await expect(await this.itemsPage?.getItemStatusByIndex(0)).toHaveText(expectedStatus);
    }
);

Then("I click on the dashboard button", async function (this: CustomWorld) {
    await this.itemsPage?.navigation.goToDashboard();
})