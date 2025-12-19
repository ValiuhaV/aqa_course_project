import { APIRequestContext, APIResponse, expect } from '@playwright/test';

export class AuthApi {
    public constructor (private readonly request: APIRequestContext) {}

    public async login(username: string, password: string): Promise<APIResponse> {
        const response = await this.request.post(
            '/api/react/authenticate/login',
            { data: { username, password }
            });
        expect(response.status()).toBe(200);
        return response;
    }

    public async logout(): Promise<APIResponse> {
        return await this.request.get('/api/react/authenticate/logout');
    }

    public async getCurrentUser(): Promise<APIResponse> {
        return this.request.get(
            '/api/react/authenticate/show'
        );
    }
}
