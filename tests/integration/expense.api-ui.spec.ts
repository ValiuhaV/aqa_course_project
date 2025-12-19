import { test, expect, APIRequestContext, APIResponse } from '@playwright/test';
import { createApiContext } from '../../src/api/helpers/api-context';
import { AuthApi } from '../../src/api/clients/auth.api';
import { ExpensesApi } from '../../src/api/clients/expenses.api';

function formatDateYYYYMMDD(date: Date): string {
    const yyyy: number = date.getFullYear();
    const mm: string = String(date.getMonth() + 1).padStart(2, '0');
    const dd: string = String(date.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
}

test.describe('API → UI integration test', () => {
    test('Expense added via API is visible in UI', async ({ page }) => {
        // ===== API PART =====
        const apiContext: APIRequestContext = await createApiContext();
        const authApi: AuthApi = new AuthApi(apiContext);
        const expensesApi: ExpensesApi = new ExpensesApi(apiContext);

        const email: string = process.env.USER_EMAIL ?? '';
        const password: string = process.env.USER_PASSWORD ?? '';
        if (!email || !password) {
            throw new Error('USER_EMAIL / USER_PASSWORD are not set');
        }

        await authApi.login(email, password);

        const date: string = formatDateYYYYMMDD(new Date());
        const uniqueComment = `API→UI integration test expense ${Date.now()}`;

        const addResponse: APIResponse = await expensesApi.add({
            date,
            expense: '999',
            currency: 'UAH',
            comment: uniqueComment,
            cash: false
        });

        expect(addResponse.status()).toBe(200);

        const addText: string = await addResponse.text();
        expect(addText).toContain('Successfully created expense ID:');

        // ===== UI PART =====
        await page.goto('/');

        await page.click('.signin-button');
        await page.fill('#login-email.login-input', email);
        await page.fill('#login-password.login-input', password);
        await page.click('.login-submit-button');

        await expect(page).toHaveURL('/');

        await page.click('a[href*="expenses"]');
        await expect(page).toHaveURL('/expenses');

        const expenseRow = page.locator('.comment-cell', {
            hasText: uniqueComment
        });
        await expect(expenseRow).toBeVisible();
    });
});
