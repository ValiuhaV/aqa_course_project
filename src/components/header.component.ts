import {Page, Locator, expect} from '@playwright/test';

export class HeaderComponent {
    private readonly page: Page;

    public get logo(): Locator {
        return this.page.locator('.brand-link');
    }

    public get themeIcon(): Locator {
        return this.page.locator('.theme-toggle');
    }

    public get darkTheme(): Locator {
        return this.page.locator('.dark-theme');
    }

    public get signInButton(): Locator {
        return this.page.locator('.signin-button');
    }

    public get signInModal(): Locator {
        return this.page.locator('.login-modal-form');
    }

    public get registerButton(): Locator {
        return this.page.locator('.register-button');
    }

    public get registerModal(): Locator {
        return this.page.locator('.register-modal-form');
    }

    public constructor(page: Page) {
        this.page = page;
    }

    public async verifyHeaderIsVisible(): Promise<void> {
        await expect(this.logo).toBeVisible();
        await expect(this.themeIcon).toBeVisible();
        await expect(this.signInButton).toBeVisible();
        await expect(this.registerButton).toBeVisible();
    }

    public async clickLogo(): Promise<void> {
        await this.logo.click();
    }

    public async verifyUserIsOnHomePage(): Promise<void> {
        await expect(this.page).toHaveURL('https://new.fophelp.pro/');
    }

    public async clickSignInButton(): Promise<void> {
        await this.signInButton.click();
    }

    public async clickRegisterButton(): Promise<void> {
        await this.registerButton.click();
    }

    public async clickThemeIcon(): Promise<void> {
        await this.themeIcon.click();
    }
}
