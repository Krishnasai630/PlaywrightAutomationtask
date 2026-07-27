import { ApiClient } from '../utils/apiClient.js';
import { config } from '../utils/config.js';

export class AuthApi {

    static async generateToken() {

        const apiContext = await ApiClient.createContext();

        const response = await ApiClient.post(
            apiContext,
            'api/login',
            {
                email: config.credentials.email,
                password: config.credentials.password
            }
        );

        const responseBody =
            await ApiClient.validateJsonResponse(response);

        console.log('Login Response:', responseBody);

        return responseBody.token;
    }
}