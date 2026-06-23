import {$authHost, $host} from './index';

class UserManageAPI {
    async create(name, pic, email, password) {
        try {
            const formData = new FormData();
            if (name) formData.append('name', name);
            if (email) formData.append('email', email);
            if (password) formData.append('password', password);
            if (pic) formData.append('pic', pic);

            const response = await $authHost.post('/s/user/create', formData);
            return response;
        }
        
        catch(e) {
            throw e;
        }
    }

    async update(id, name, pic, email, password) {
        try {
            const formData = new FormData();
            if (name) formData.append('name', name);
            if (email) formData.append('email', email);
            if (password) formData.append('password', password);
            if (pic) formData.append('pic', pic);

            const response = await $authHost.post(`/s/user/update/${id}`, formData);
            return response;
        }
        
        catch(e) {
            throw e;
        }
    }

    async delete(id) {
        try {
            const response = await $authHost.post(`/s/user/delete/${id}`);
            return response;
        }
        
        catch(e) {
            throw e;
        }
    }

    async getOneByPk(id) {
        try {
            const response = await $authHost.get(`/s/user/id/${id}`);
            return response;
        }
        
        catch(e) {
            throw e;
        }
    }

    async getOneByEmail(email) {
        try {
            const response = await $authHost.get(`/s/user/email/${email}`);
            return response;
        }
        
        catch(e) {
            throw e;
        }
    }

    async getAll() {
        try {
            const response = await $authHost.get('/s/user/all');
            return response;
        }
        
        catch(e) {
            throw e;
        }
    }
}

export default new UserManageAPI();