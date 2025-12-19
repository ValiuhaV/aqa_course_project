import { APIRequestContext, APIResponse } from '@playwright/test';

export interface AddIncomePayload {
    date: string;
    income: string;
    currency: string;
    comment: string;
    cash: boolean;
}

export class IncomesApi {
    public constructor(private readonly request: APIRequestContext) {}

    public async getAll(): Promise<APIResponse> {
        return await this.request.get('/api/v2/incomes');
    }

    public async add(payload: AddIncomePayload): Promise<APIResponse> {
        return await this.request.post('/api/v2/incomes/add', { data: payload });
    }

    public async delete(id: string): Promise<APIResponse> {
        return await this.request.post('/api/v2/incomes/delete', {
            data: { id }
        });
    }
}
