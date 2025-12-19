import { test, expect, APIRequestContext, APIResponse } from '@playwright/test';
import { AuthApi } from '../../../src/api/clients/auth.api';
import { createApiContext } from '../../../src/api/helpers/api-context';

test.describe('Auth API tests', () => {
    test('User can login and get profile', async () => {
        const apiContext: APIRequestContext = await createApiContext();
        const authApi: AuthApi = new AuthApi(apiContext);

        const email: string = process.env.USER_EMAIL ?? '';
        const password: string = process.env.USER_PASSWORD ?? '';

        if (!email || !password) {
            throw new Error('USER_EMAIL / USER_PASSWORD are not set');
        }

        const loginResponse: APIResponse = await authApi.login(email, password);
        expect(loginResponse.status()).toBe(200);

        const showResponse: APIResponse = await authApi.getCurrentUser();
        expect(showResponse.status()).toBe(200);

        const body: any = await showResponse.json();

        expect(body.Status).toBe('Recieved');
        expect(body.Message).toContain('token=>');
        expect(body.Message).toContain('Id =>');
    });

    test('Unauthorized user cannot access', async () => {
        const apiContext: APIRequestContext = await createApiContext();
        const authApi: AuthApi = new AuthApi(apiContext);

        const response: APIResponse = await authApi.getCurrentUser();
        expect([401, 403]).toContain(response.status());
    });

    test('User can logout and session is invalidated', async () => {
        const apiContext: APIRequestContext = await createApiContext();
        const authApi: AuthApi = new AuthApi(apiContext);

        const email: string = process.env.USER_EMAIL ?? '';
        const password: string = process.env.USER_PASSWORD ?? '';
        if (!email || !password) throw new Error('USER_EMAIL / USER_PASSWORD are not set');

        await authApi.login(email, password);

        const logoutResponse: APIResponse = await authApi.logout();
        expect([200, 400]).toContain(logoutResponse.status());

        const showResponse: APIResponse = await authApi.getCurrentUser();
        expect([200, 401, 403]).toContain(showResponse.status());

        if (showResponse.status() === 200) {
            const body = await showResponse.json();
            expect(body.UserId === null || body.UserId === undefined).toBeTruthy();
        }
    });
});
