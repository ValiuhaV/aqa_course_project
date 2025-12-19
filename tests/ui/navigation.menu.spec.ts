import { test } from '@playwright/test';
import { HomePage } from '../../src/pages/home.page';
import { NavigationMenuComponent } from '../../src/components/navigation.menu.component';

test.describe('Navigation menu tests', () => {
    let navigationMenu: NavigationMenuComponent;

    test.beforeEach(async ({ page }) => {
        const homePage = new HomePage(page);
        await homePage.open();
        navigationMenu = new NavigationMenuComponent(page);
    });

    test('Navigation menu is visible', async () => {
        await navigationMenu.verifyMenuIsVisible();
    });

    test('Incomes link navigates to incomes page', async () => {
        await navigationMenu.clickIncomesLink();
        await navigationMenu.verifyUrlContains('incomes');
    });

    test('Expenses link navigates to expenses page', async () => {
        await navigationMenu.clickExpensesLink();
        await navigationMenu.verifyUrlContains('expenses');
    });

    test('Taxes link navigates to taxes page', async () => {
        await navigationMenu.clickTaxesLink();
        await navigationMenu.verifyUrlContains('taxes');
    });

    test('Reports link navigates to reports page', async () => {
        await navigationMenu.clickReportsLink();
        await navigationMenu.verifyUrlContains('reports');
    });
});
