import { request, expect } from '@playwright/test';
import { config } from './config.js';

export class ApiClient {

    static async createContext(token = null) {

        const headers = {
            ...config.headers
        };

        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        return await request.newContext({
            baseURL: config.baseURL,
            extraHTTPHeaders: headers
        });
    }

    static async get(apiContext, endpoint) {

        const response = await apiContext.get(endpoint);

        console.log(`GET URL: ${response.url()}`);
        console.log(`GET Status: ${response.status()}`);

        return response;
    }

    static async post(apiContext, endpoint, body) {

        const response = await apiContext.post(endpoint, {
            data: body
        });

        console.log(`POST URL: ${response.url()}`);
        console.log(`POST Status: ${response.status()}`);

        return response;
    }

    static async put(apiContext, endpoint, body) {

        const response = await apiContext.put(endpoint, {
            data: body
        });

        console.log(`PUT URL: ${response.url()}`);
        console.log(`PUT Status: ${response.status()}`);

        return response;
    }

    static async validateJsonResponse(response) {

    console.log('Response URL:', response.url());

    console.log('Response Status:', response.status());

    console.log(
        'Response Headers:',
        response.headers()
    );

    const responseText = await response.text();

    console.log('Response Body:', responseText);

    expect(response.ok()).toBeTruthy();

    const contentType =
        response.headers()['content-type'];

    expect(contentType)
        .toContain('application/json');

    return JSON.parse(responseText);
}
}