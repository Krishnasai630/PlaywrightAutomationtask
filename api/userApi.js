import { ApiClient } from '../utils/apiClient.js';

export class UserApi {

    constructor(token) {
        this.token = token;
    }

    async createUser(userPayload) {

        const apiContext =
            await ApiClient.createContext(this.token);

        const response = await ApiClient.post(
            apiContext,
            'api/users',
            userPayload
        );

        return response;
    }

    async getUser(userId) {

        const apiContext =
            await ApiClient.createContext(this.token);

        const response = await ApiClient.get(
            apiContext,
            `api/users/${userId}`
        );

        return response;
    }

    async updateUser(userId, payload) {

        const apiContext =
            await ApiClient.createContext(this.token);

        const response = await ApiClient.put(
            apiContext,
            `api/users/${userId}`,
            payload
        );

        return response;
    }
}