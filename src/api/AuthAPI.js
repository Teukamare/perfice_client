import {$authHost, $host} from './index';

class AuthAPI {
    async register (name, email, password) {
        try {
            const response = await $host.post('/me/reg', {name, email, password});
            return response;
        }

        catch(e) {
            throw e;
        }
    };

    async login (email, password) {
        try {
            const response = await $host.post('/me/login', {email, password});
            return response;
        }

        catch(e) {
            throw e;
        }
    }

    async verify (token) {
        try {
            const response = await $authHost.get('/me/verify');
            return response;
        }

        catch(e) {
            throw e;
        }
    }
}

export default new AuthAPI;