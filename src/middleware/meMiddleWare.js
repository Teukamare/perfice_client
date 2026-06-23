import authMiddleWare from './authMiddleWare';
import UserManageAPI from '../api/UserManageAPI';
import PageManageAPI from '../api/PageManageAPI';
import LinkManageAPI from '../api/LinkManageAPI';

class meMiddleWare {
async indedify() {
        try {
            const response = await authMiddleWare.verify();
            const currentUser = response.data.info.user;
            const userMedia = response.data.info.media || currentUser.media || null;
            
            const finalUser = {
                ...currentUser,
                media: userMedia
            };

            const pages = await PageManageAPI.getAllByUserId(currentUser.id);
            const pagesData = Array.isArray(pages.data.info) ? pages.data.info : [];
            
            return {info: {user: finalUser, pages: pagesData}};
        }
        catch(e) {
            return {errorMessage: e.response?.data?.error || "Unknown action"};
        }
    }

    async getPageByUsername(username) {
        try {
            const page = await PageManageAPI.getOneByUserName(username);
            return page;
        }

        catch(e) {
            return {errorMessage: e.response?.data?.error || "Failed to fetch links"};
        }
    }
    
    async getPageLinks(pageId) {
        try {
            const links = await LinkManageAPI.getAllByPageId(pageId);
            const linksData = Array.isArray(links.data.info) ? links.data.info : [];
            
            return {info: linksData};
        }
        catch(e) {
            return {errorMessage: e.response?.data?.error || "Failed to fetch links"};
        }
    }

    async updateUser(id, name, pic, email, password) {
        try {
            const response = await UserManageAPI.update(id, name, pic, email, password);
            return {info: true, data: response.data.info};
        }
        
        catch(e) {
            return {errorMessage: e.response?.data?.error || "Failed to update user account"};
        }
    }

    async deleteUser(id) {
        try {
            await UserManageAPI.delete(id);
            return {info: true};
        }
        
        catch(e) {
            return {errorMessage: e.response?.data?.error || "Failed to delete user account"};
        }
    }

    async createPage(username, pic, title, topic, theme, userId) {
        try {
            const response = await PageManageAPI.create(username, pic, title, topic, theme, userId);
            return {info: true, data: response.data.info}
        }

        catch(e) {
            return {errorMessage: e.response?.data?.error || "Failed to update link"};
        }
    }

    async updatePage(id, username, pic, title, topic, theme) {
        try {
            const response = await PageManageAPI.update(id, username, pic, title, topic, theme);
            return {info: true, data: response.data.info};
        }
        
        catch(e) {
            return {errorMessage: e.response?.data?.error || "Failed to update page"};
        }
    }

    async deletePage(id) {
        try {
            await PageManageAPI.delete(id);
            return {info: true};
        }
        
        catch(e) {
            return {errorMessage: e.response?.data?.error || "Failed to delete page"};
        }
    }

    async createLink(title, content, active, pageId) {
        try {
            const response = await LinkManageAPI.create(title, content, active, pageId);
            return {info: true, data: response.data.info};
        }

        catch(e) {
            return {errorMessage: e.response?.data?.error || "Failed to create link"};
        }
    }

    async updateLink(id, title, content, active) {
        try {
            const response = await LinkManageAPI.update(id, title, content, active);
            return {info: true, data: response.data.info};
        }

        catch(e) {
            return {errorMessage: e.response?.data?.error || "Failed to update link"};
        }
    }

    async deleteLink(id) {
        try {
            await LinkManageAPI.delete(id);
            return {info: true };
        }

        catch(e) {
            return {errorMessage: e.response?.data?.error || "Failed to delete link"};
        }
    }
}

export default new meMiddleWare();