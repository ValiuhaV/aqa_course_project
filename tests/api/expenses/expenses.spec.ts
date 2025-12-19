import { test, expect, APIRequestContext, APIResponse } from '@playwright/test';
import { createApiContext } from '../../../src/api/helpers/api-context';
import { AuthApi } from '../../../src/api/clients/auth.api';
import { ExpensesApi } from '../../../src/api/clients/expenses.api';

function formatDateYYYYMMDD(date: Date): string {
    const yyyy: number = date.getFullYear();
    const mm: string = String(date.getMonth() + 1).padStart(2, '0');
    const dd: string = String(date.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
}

function extractExpenseId(text: string): string {
    const match: RegExpMatchArray | null = text.match(/Successfully created expense ID:\s*(.+)$/);

    if (!match) {
        throw new Error(`Cannot extract expense ID from response: ${text}`);
    }

    return match[1];
}

test.describe('Expenses API tests', () => {
    let apiContext: APIRequestContext;
    let expensesApi: ExpensesApi;

    test.beforeEach(async () => {
        apiContext = await createApiContext();
        expensesApi = new ExpensesApi(apiContext);
    });

    test('Unauthorized user cannot access expenses list', async () => {
        const response: APIResponse = await expensesApi.getAll();
        expect([401, 403]).toContain(response.status());
    });

    test('Unauthorized user cannot add expense', async () => {
        const today: string = formatDateYYYYMMDD(new Date());

        const response: APIResponse = await expensesApi.add({
            date: today,
            expense: '50000',
            currency: 'UAH',
            comment: 'Unauthorized add attempt',
            cash: true
        });

        expect([401, 403]).toContain(response.status());
    });

    test('User can add expense, see it in list, then delete it', async () => {
        const authApi: AuthApi = new AuthApi(apiContext);

        const email: string = process.env.USER_EMAIL ?? '';
        const password: string = process.env.USER_PASSWORD ?? '';
        if (!email || !password) {
            throw new Error('USER_EMAIL / USER_PASSWORD are not set');
        }

        await authApi.login(email, password);

        const d: Date = new Date();
        d.setDate(d.getDate() - 2);
        const date: string = formatDateYYYYMMDD(d);

        const addResponse: APIResponse = await expensesApi.add({
            date,
            expense: '1500',
            currency: 'UAH',
            comment: 'Playwright API expense test',
            cash: false
        });
        const status: number = addResponse.status();
        const body: string = await addResponse.text();

        if (status !== 200) {
            console.log('ADD expense status:', status);
            console.log('ADD expense body:', body);
        }

        expect(status).toBe(200);

        expect(addResponse.status()).toBe(200);

        const addText: string = await addResponse.text();
        const expenseId: string = extractExpenseId(addText);

        const getAllResponse: APIResponse = await expensesApi.getAll();
        expect(getAllResponse.status()).toBe(200);

        const allExpenses: unknown = await getAllResponse.json();
        expect(JSON.stringify(allExpenses)).toContain(expenseId);

        const deleteResponse: APIResponse = await expensesApi.delete(expenseId);
        expect(deleteResponse.status()).toBe(200);

        const deleteText: string = await deleteResponse.text();
        expect(deleteText.toLowerCase()).toContain('success');
    });
});
