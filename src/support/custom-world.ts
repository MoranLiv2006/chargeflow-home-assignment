import { setWorldConstructor, World, IWorldOptions } from '@cucumber/cucumber';
import { BrowserContext, Page } from '@playwright/test';
import {LoginPage} from "../pages/login.page";
import {DashboardPage} from "../pages/dashboard.page";
import ItemsPage from "../pages/items.page";


export interface ICustomWorld extends World {
    context?: BrowserContext;
    page?: Page;
    loginPage?: LoginPage;
    dashboardPage?: DashboardPage;
    itemsPage?: ItemsPage;
}

export class CustomWorld extends World implements ICustomWorld {
    context?: BrowserContext;
    page?: Page;
    loginPage?: LoginPage;
    dashboardPage?: DashboardPage;
    itemsPage?: ItemsPage;
    firstItemData?: {
        id: string;
        title: string;
        amount: string;
        status: string;
    };

    constructor(options: IWorldOptions) {
        super(options);
    }

    // Lazy load Page Objects
    init(page: Page) {
        this.page = page;
        this.loginPage = new LoginPage(page);
        this.dashboardPage = new DashboardPage(page);
        this.itemsPage = new ItemsPage(page);
    }
}

setWorldConstructor(CustomWorld);