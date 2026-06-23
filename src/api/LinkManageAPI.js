import {$authHost, $host} from './index';

class LinkManageAPI {
    async create(title, content, active, pageId) {
        try {
            const response = await $authHost.post('/s/link/create', {title, content, active, pageId});
            return response;
        }

        catch(e) {
            throw e;
        }
    }

    async update(id, title, content, active) {
        try {
            const response = await $authHost.post(`/s/link/update/${id}`, {title, content, active});
            return response;
        }

        catch(e) {
            throw e;
        }
    }

    async delete(id) {
        try {
            const response = await $authHost.post(`/s/link/delete/${id}`);
            return response;
        }

        catch(e) {
            throw e;
        }
    }

    async getOneByPk(id) {
        try {
            const response = await $authHost.get(`/s/link/id/${id}`);
            return response;
        }

        catch(e) {
            throw e;
        }
    }

    async getAllByPageId(pageId) {
        try {
            const response = await $authHost.get(`/s/link/pageid/${pageId}`);
            return response;
        }

        catch(e) {
            throw e;
        }
    }

    async getAll() {
        try {
            const response = await $authHost.get(`/s/link/all}`);
            return response;
        }

        catch(e) {
            throw e;
        }
    }
}

export default new LinkManageAPI;