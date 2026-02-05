import {Locator, Page} from '@playwright/test';
import BaseComponent from './base.component';

export default class NavigationComponent extends BaseComponent {
    private readonly navBrand: Locator;
    private readonly dashboardLink: Locator;
    private readonly itemsLink: Locator;
    private readonly logoutButton: Locator;

    constructor(page: Page) {
        const root = page.locator('nav.nav');
        super(page, root);

        this.navBrand = root.locator('.nav-brand');
        this.dashboardLink = root.getByRole('link', {name: 'Dashboard'});
        this.itemsLink = root.getByRole('link', {name: 'Items'});
        this.logoutButton = root.getByRole('button', {name: 'Logout'});
    }

    async goToDashboard() {
        await this.click(this.dashboardLink);
    }

    async goToItems() {
        await this.click(this.itemsLink);
    }

    async logout() {
        await this.click(this.logoutButton);
    }

    async expectBrand(text: string) {
        await this.expectContainsText(this.navBrand, text);
    }
}