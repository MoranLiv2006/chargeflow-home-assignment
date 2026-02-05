import {Locator, Page} from '@playwright/test';

import NavigationComponent from '../components/navigation.component';
import ItemDialogComponent from '../components/item-dialog.component';
import BasePage from "./base.page";

export default class ItemsPage extends BasePage {
    readonly navigation: NavigationComponent;
    readonly dialog: ItemDialogComponent;

    readonly itemsTitle: Locator;
    readonly itemRows: Locator;
    readonly itemIds: Locator;
    readonly itemTitles: Locator;
    readonly itemAmounts: Locator;
    readonly itemStatusBadges: Locator;

    constructor(page: Page) {
        super(page);
        this.navigation = new NavigationComponent(page);
        this.dialog = new ItemDialogComponent(page);

        this.itemsTitle = page.locator('.items-title');
        this.itemRows = page.locator('.item-row');
        this.itemIds = page.locator('.item-row .item-id');
        this.itemTitles = page.locator('.item-row .item-title');
        this.itemAmounts = page.locator('.item-row .item-amount');
        this.itemStatusBadges = page.locator('.item-row .status-badge');
    }

    async getItemsPageTitle() {
        return this.itemsTitle
    }

    async getItemRows() {
        return this.itemRows;
    }

    async clickOnTheFirstItemRow() {
        await this.clickOnElement(this.itemRows.first());
    }

    async getItemStatusByIndex(index: number) {
        return this.itemStatusBadges.nth(index);
    }
}