import { APIRequestContext, APIResponse } from '@playwright/test';

export interface AddExpensePayload {
    date: string;
    expense: string;
    currency: string;
    comment: string;
    cash: boolean;
}

export interface ApiStatusResponse {
    Status?: string;
    Message?: string;
}

export class ExpensesApi {
    public constructor (private readonly request: APIRequestContext) {}

    public async getAll(): Promise<APIResponse> {
        return await this.request.get('/api/v2/expenses');
    }

    public async add(payload: AddExpensePayload): Promise<APIResponse> {
        return await this.request.post('/api/v2/expenses/add', { data: payload });
    }

    public async delete(id: string): Promise<APIResponse> {
        return await this.request.post('/api/v2/expenses/delete', { data: { id } });
    }
}
