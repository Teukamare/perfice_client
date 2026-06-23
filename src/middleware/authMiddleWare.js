import AuthAPI from "../api/AuthAPI";

class authMiddleWare {
    async register(name, email, password) {
        try {
            const response = await AuthAPI.register(name, email, password);
            if (response && response.status === 200) {
                const authHeader = response.headers['authorization'].split(' ')[1];
                if (authHeader) {
                    localStorage.setItem('token', authHeader);
                    return {message: 'Ok'}
                }
            }
        }

        catch(e) {
            if (e.response && e.response.data) {
                return {errorMessage: e.response.data.error};
            }
        }
    }

    async login(email, password) {
        try {
            const response = await AuthAPI.login(email, password);

            if (response && response.status === 200) {
                const authHeader = response.headers['authorization'].split(' ')[1];
                if (authHeader) {
                    localStorage.setItem('token', authHeader);
                    return {message: 'Ok'}
                }
            }
        }

        catch(e) {
            if (e.response && e.response.data) {
                return {errorMessage: e.response.data.error};
            }
        }
    }

    async logout() {
        try {
            localStorage.removeItem('token');
            return {message: 'Ok'};
        }

        catch(e) {
            if (e.response && e.response.data) {
                return {errorMessage: e.response.data.error};
            }
        }
    }

    async verify() {
        try {
            const response = await AuthAPI.verify();
            return response; 
        }
        catch(e) {
            if (e.response && e.response.data) {
                return { errorMessage: e.response.data.error || "Token invalid" };
            }
            return {errorMessage: "Network error"};
        }
    }
}

export default new authMiddleWare;