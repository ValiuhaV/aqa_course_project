import {Page, Locator, expect} from '@playwright/test';

export class NavigationMenuComponent {
    private readonly page: Page;
    public constructor(page: Page) {
        this.page = page;
    }

    public get menu(): Locator {
        return this.page.locator('.nav-menu');
    }

    public get IncomesLink(): Locator {
        return this.page.locator('a[href*="incomes"]');
    }

    public get ExpensesLink(): Locator {
        return this.page.locator('a[href*="expenses"]');
    }

    public get TaxesLink(): Locator {
        return this.page.locator('button.nav-link', { hasText: 'Податки' });
    }

    public get ReportsLink(): Locator {
        return this.page.locator('button.nav-link', { hasText: 'Звіти' });
    }

    public async verifyMenuIsVisible(): Promise<void> {
        await expect(this.menu).toBeVisible();
    }

    public async clickIncomesLink(): Promise<void> {
        await this.IncomesLink.click();
    }

    public async clickExpensesLink(): Promise<void> {
        await this.ExpensesLink.click();
    }

    public async clickTaxesLink(): Promise<void> {
        await this.TaxesLink.click();
    }

    public async clickReportsLink(): Promise<void> {
        await this.ReportsLink.click();
    }

    public async verifyUrlContains(path: string): Promise<void> {
        await expect(this.page).toHaveURL(new RegExp(path));
    }
}
