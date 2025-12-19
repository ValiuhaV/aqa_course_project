import { Page, Locator } from '@playwright/test';

export class HomePage {
    private readonly page: Page;

    public get header(): Locator {
        return this.page.locator('.header');
    }

    public get navigationMenu(): Locator {
        return this.page.locator('.nav-menu');
    }

    public get mainContent(): Locator {
        return this.page.locator('.main-content');
    }

    public get footer(): Locator {
        return this.page.locator('.home-footer');
    }

    public constructor(page: Page) {
        this.page = page;
    }

    public async open(): Promise<void> {
        await this.page.goto('/');
    }
}
