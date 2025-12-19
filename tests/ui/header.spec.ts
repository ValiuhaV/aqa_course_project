import { test, expect } from '@playwright/test';
import { HomePage } from '../../src/pages/home.page';
import { HeaderComponent } from '../../src/components/header.component';


test.describe('Header tests', () => {
    let headerComponent: HeaderComponent;

    test.beforeEach(async ({ page }) => {
        const homePage = new HomePage(page);
        await homePage.open();
        headerComponent = new HeaderComponent(page);
    });

    test('All header elements are visible', async () => {
        await headerComponent.verifyHeaderIsVisible();
    });

    test('Logo navigates to home page', async () => {
        await headerComponent.clickLogo();
        await headerComponent.verifyUserIsOnHomePage();
    });

    test('Theme icon switches theme', async () => {
        await headerComponent.clickThemeIcon();
        await expect(headerComponent.darkTheme).toBeVisible();
    });

    test('SignIn button opens sign in modal window', async () => {
        await headerComponent.clickSignInButton();
        await expect(headerComponent.signInModal).toBeVisible();
    });

    test('Register button opens register modal window', async () => {
        await headerComponent.clickRegisterButton();
        await expect(headerComponent.registerModal).toBeVisible();
    });
});
