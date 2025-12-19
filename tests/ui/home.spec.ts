import { test, expect } from '@playwright/test';
import { HomePage } from '../../src/pages/home.page';

test.describe('Home page tests', () => {
    let homePage: HomePage;

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        await homePage.open();
    });

    test('Header is visible', async () => {
        await expect(homePage.header).toBeVisible();
    });

    test('Navigation menu is visible', async () => {
        await expect(homePage.navigationMenu).toBeVisible();
    });

    test('Main content is visible', async () => {
        await expect(homePage.mainContent).toBeVisible();
    });

    test('Footer is visible', async () => {
        await expect(homePage.footer).toBeVisible();
    });
});
