import {Locator, Page} from '@playwright/test';
import BaseComponent from './base.component';

export default class ItemDialogComponent extends BaseComponent {
    private readonly dialogTitle: Locator;
    private readonly titleValue: Locator;
    private readonly statusValue: Locator;
    private readonly amountValue: Locator;
    private readonly createdValue: Locator;
    private readonly closeButton: Locator;
    private readonly markReviewedButton: Locator;

    constructor(page: Page) {
        const root = page.locator('.modal-overlay');
        super(page, root);

        this.dialogTitle = root.locator('.modal-title');
        this.titleValue = root.locator('.modal-field-label', {hasText: 'Title:'}).locator('.. >> .modal-field-value');
        this.statusValue = root.locator('.modal-field-label', {hasText: 'Status:'}).locator('.. >> .modal-field-value >> .status-badge');
        this.amountValue = root.locator('.modal-field-label', {hasText: 'Amount:'}).locator('.. >> .modal-field-value');
        this.createdValue = root.locator('.modal-field-label', {hasText: 'Created:'}).locator('.. >> .modal-field-value');
        this.closeButton = root.getByRole('button', {name: 'Close'});
        this.markReviewedButton = root.getByRole('button', {name: 'Mark as Reviewed'});
    }

    async getDialogTitle() {
        return this.dialogTitle;
    }

    async getItemData() {
        return {
            title: await this.getText(this.titleValue),
            status: await this.getText(this.statusValue),
            amount: await this.getText(this.amountValue),
            created: await this.getText(this.createdValue),
        };
    }

    async close() {
        await this.click(this.closeButton);
    }

    async getStatus() {
        return this.statusValue;
    }

    async getMarkAsReviewedButton() {
        return this.markReviewedButton;
    }

    async markAsReviewed() {
        await this.click(await this.getMarkAsReviewedButton());
    }
}