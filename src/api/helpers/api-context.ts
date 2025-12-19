import { request, APIRequestContext } from '@playwright/test';

export async function createApiContext(): Promise<APIRequestContext> {
    return await request.newContext({
        baseURL: process.env.API_URL || 'https://new.fophelp.pro'
    });
}
