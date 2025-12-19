import { test, expect, APIRequestContext, APIResponse } from '@playwright/test';
import { createApiContext } from '../../../src/api/helpers/api-context';
import { AuthApi } from '../../../src/api/clients/auth.api';
import { IncomesApi } from '../../../src/api/clients/incomes.api';

function formatDateYYYYMMDD(date: Date): string {
    const yyyy: number = date.getFullYear();
    const mm: string = String(date.getMonth() + 1).padStart(2, '0');
    const dd: string = String(date.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
}

function extractIncomeId(text: string): string {
    const patterns: RegExp[] = [/Successfully created income ID:\s*(.+)$/i, /Successfully created.*ID:\s*(.+)$/i, /ID:\s*(.+)$/i];

    for (const p of patterns) {
        const m: RegExpMatchArray | null = text.match(p);
        if (m) return m[1].trim();
    }

    throw new Error(`Cannot extract income ID from response: ${text}`);
}

test.describe('Incomes API tests', () => {
    let apiContext: APIRequestContext;
    let incomesApi: IncomesApi;

    test.beforeEach(async () => {
        apiContext = await createApiContext();
        incomesApi = new IncomesApi(apiContext);
    });

    test('Unauthorized user cannot access incomes list', async () => {
        const response: APIResponse = await incomesApi.getAll();
        expect([401, 403]).toContain(response.status());
    });

    test('Unauthorized user cannot add income', async () => {
        const today: string = formatDateYYYYMMDD(new Date());

        const response: APIResponse = await incomesApi.add({
            date: today,
            income: '1000',
            currency: 'UAH',
            comment: 'Unauthorized add attempt',
            cash: true
        });

        expect([401, 403]).toContain(response.status());
    });

    test('User can add income, see it in list, then delete it', async () => {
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

        const addResponse: APIResponse = await incomesApi.add({
            date,
            income: '2500',
            currency: 'UAH',
            comment: 'Playwright API income test',
            cash: false
        });

        expect(addResponse.status()).toBe(200);

        const addText: string = await addResponse.text();
        const incomeId: string = extractIncomeId(addText);

        const getAllResponse: APIResponse = await incomesApi.getAll();
        expect(getAllResponse.status()).toBe(200);

        const allIncomes: unknown = await getAllResponse.json();
        expect(JSON.stringify(allIncomes)).toContain(incomeId);

        const deleteResponse: APIResponse = await incomesApi.delete(incomeId);
        expect(deleteResponse.status()).toBe(200);

        const deleteText: string = await deleteResponse.text();
        expect(deleteText.toLowerCase()).toContain('success');
    });
});
