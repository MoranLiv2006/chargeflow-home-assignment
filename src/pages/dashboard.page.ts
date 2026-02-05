import {Page, Locator} from '@playwright/test';
import BasePage from "./base.page";
import NavigationComponent from "../components/navigation.component";


export class DashboardPage extends BasePage {

    private readonly title: Locator;
    private readonly welcomeMessage: Locator;
    private readonly listOfCards: Locator;
    private readonly navigation: NavigationComponent;


    constructor(page: Page) {
        super(page);
        this.title = this.page.getByRole("heading", {level: 1});
        this.welcomeMessage = this.page.locator(".welcome-message");
        this.listOfCards = this.page.locator(".dashboard-card");
        this.navigation = new NavigationComponent(page);
    }

    async getDashboardPageTitle() {
        return this.title;
    }

    async getWelcomeMessage() {
        return this.welcomeMessage;
    }

    async getListOfCards() {
        return this.listOfCards;
    }

    async getCardsTitles() {
        let cardsTitles: string[] = [];
        for (let i = 0; i < await this.listOfCards.count(); i++) {
            cardsTitles.push(await this.listOfCards.locator(" > h2").nth(i).textContent() || "");
        }
        return cardsTitles;
    }

    async clickOnLogout() {
        await this.navigation.logout();
    }

    async clickOnItems() {
        // await this.clickOnElement(this.navigation.itemsLink);
        await this.navigation.goToItems();
    }

    // private dashboardHeader = () => this.page.locator('h1');

    // async waitForDashboardLoad() {
    //     // Sync point: Wait for URL AND element to prevent flakes
    //     await this.page.waitForURL(/.*dashboard/);
    //     await this.dashboardHeader().waitFor({state: 'visible', timeout: 10000});
    // }
    //
    // async getHeaderTitle() {
    //     return await this.dashboardHeader().innerText();
    // }
}