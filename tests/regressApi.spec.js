import { test, expect } from '@playwright/test';

import { AuthApi } from '../api/authApi.js';
import { UserApi } from '../api/userApi.js';

import { Helper } from '../utils/helper.js';
import { ApiClient } from '../utils/apiClient.js';

test('Complete API Flow Using Playwright', async () => {

    // Generate Token
    const token = await AuthApi.generateToken();

    console.log('Generated Token:', token);

    // Initialize User API
    const userApi = new UserApi(token);

    // Create Dynamic Payload
    const createPayload =
        Helper.generateRandomUser();

    console.log('Create Payload:', createPayload);

    // POST Request
    const createResponse =
        await userApi.createUser(createPayload);

    expect(createResponse.status()).toBe(201);

    const createResponseBody =
        await ApiClient.validateJsonResponse(createResponse);

    console.log(
        'Create User Response:',
        createResponseBody
    );

    // Retrieve Dynamic ID
    const userId = createResponseBody.id;

    console.log('Created User ID:', userId);

    // GET Request
    const getResponse =
        await userApi.getUser(2);

    expect(getResponse.status()).toBe(200);

    const getResponseBody =
        await ApiClient.validateJsonResponse(getResponse);

    console.log(
        'GET User Response:',
        getResponseBody
    );

    // Dynamic PUT Payload
    const updatePayload =
        Helper.generateUpdatedUser();

    console.log(
        'Update Payload:',
        updatePayload
    );

    // PUT Request
    const updateResponse =
        await userApi.updateUser(
            userId,
            updatePayload
        );

    expect(updateResponse.status()).toBe(200);

    const updateResponseBody =
        await ApiClient.validateJsonResponse(updateResponse);

    console.log(
        'Updated Response:',
        updateResponseBody
    );

    // Assertions
    expect(updateResponseBody.name)
        .toBe(updatePayload.name);

    expect(updateResponseBody.job)
        .toBe(updatePayload.job);
});