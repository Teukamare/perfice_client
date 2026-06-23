import {$authHost, $host} from './index';

class PageManageAPI {
    async create(username, pic, title, topic, theme, userId) {
        try {
            const formData = new FormData();
            formData.append('username', username || '');
            formData.append('title', title || '');
            formData.append('topic', topic || '');
            formData.append('theme', theme || '');
            formData.append('userId', userId || '');
            formData.append('pic', pic);

            const response = await $authHost.post('/s/page/create', formData);
            return response;
        }
        
        catch(e) {
            throw e;
        }
    }

    async update(id, username, pic, title, topic, theme) {
        try {
            const formData = new FormData();
            formData.append('username', username || '');
            formData.append('title', title || '');
            formData.append('topic', topic || '');
            formData.append('theme', theme || '');
            formData.append('pic', pic);

            const response = await $authHost.post(`/s/page/update/${id}`, formData);
            return response;
        }
        
        catch(e) {
            throw e;
        }
    }

    async delete(id) {
        try {
            const response = await $authHost.post(`/s/page/delete/${id}`);
            return response;
        }
        
        catch(e) {
            throw e;
        }
    }

    async getOneByPk(id) {
        try {
            const response = await $authHost.get(`/s/page/id/${id}`);
            return response;
        }
        
        catch(e) {
            throw e;
        }
    }

    async getOneByUserName(username) {
        try {
            const response = await $authHost.get(`/s/page/username/${username}`);
            return response;
        }
        
        catch(e) {
            throw e;
        }
    }

    async getAllByUserId(userId) {
        try {
            const response = await $authHost.get(`/s/page/userid/${userId}`);
            return response;
        }
        
        catch(e) {
            throw e;
        }
    }

    async getAll() {
        try {
            const response = await $authHost.get('/s/page/all');
            return response;
        }
        
        catch(e) {
            throw e;
        }
    }
}

export default new PageManageAPI();