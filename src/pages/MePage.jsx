import React, { useState, useEffect } from 'react';

import meMiddleWare from '../middleware/meMiddleWare';
import AuthPopup from '../components/outfit/AuthPopup';
import MeSidebar from '../components/elements/MeSidebar';
import MeEditor from '../components/elements/MeEditor';
import MePreview from '../components/elements/MePreview';

import PageModal from '../components/modals/PageModal';
import DeletePageModal from '../components/modals/DeletePageModal';
import UserAccountModal from '../components/modals/UserAccountModal';
import CredentialsModal from '../components/modals/CredentialsModal';
import DeleteAccountModal from '../components/modals/DeleteAccountModal';

import { Helmet } from 'react-helmet-async';
import '../css/MePage.css';

export default function MePage() {
    const [user, setUser] = useState(null);
    const [pages, setPages] = useState([]);
    const [selectedPage, setSelectedPage] = useState(null);
    const [links, setLinks] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState('');

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('create');
    const [pageToDelete, setPageToDelete] = useState(null);
    
    const [isUserModalOpen, setIsUserModalOpen] = useState(false);
    const [isCredModalOpen, setIsCredModalOpen] = useState(false);
    const [isDeleteUserModalOpen, setIsDeleteUserModalOpen] = useState(false);
    
    const [userFormData, setUserFormData] = useState({ name: '', pic: null });
    const [credFormData, setCredFormData] = useState({ email: '', password: '' });
    const [formData, setFormData] = useState({ id: null, username: '', title: '', topic: '', pic: null });
    
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const data = await meMiddleWare.indedify();

        if (data.errorMessage) {
            setErrorMessage(data.errorMessage);
        } else {
            const timestamp = Date.now(); 

            const fetchedUser = data.info.user;
            if (fetchedUser?.media?.url) {
                fetchedUser.media.url = `${fetchedUser.media.url.split('?')[0]}?t=${timestamp}`;
            }
            setUser(fetchedUser);

            const rawPages = Array.isArray(data.info.pages) ? data.info.pages : [];
            const flattenedPages = rawPages.map(item => {
                let pageObj = item.page ? { ...item.page, media: item.media } : item;
                if (pageObj?.media?.url) {
                    pageObj.media.url = `${pageObj.media.url.split('?')[0]}?t=${timestamp}`;
                }
                return pageObj;
            });

            setPages(flattenedPages);

            setSelectedPage(prevSelected => {
                if (!prevSelected) return null;
                const updatedPage = flattenedPages.find(p => (p.id || p._id) === (prevSelected.id || prevSelected._id));
                return updatedPage || prevSelected;
            });
        }
        setIsLoading(false);
    };

    const handleSelectPage = async (page) => {
        const pageId = page.id || page._id;
        setSelectedPage(page);

        const linksData = await meMiddleWare.getPageLinks(pageId);

        if (linksData.errorMessage) {
            setErrorMessage(linksData.errorMessage);
        } else {
            const formattedLinks = (linksData.info || []).map(link => ({
                ...link,
                url: link.content || link.url || '',
                isActive: link.active !== undefined ? link.active : true 
            }));
            setLinks(formattedLinks);
        }
    };

    const openCreatePageModal = () => {
        setFormData({ id: null, username: '', title: '', topic: '', pic: null });
        setModalMode('create');
        setIsModalOpen(true);
    };

    const openEditPageModal = (page) => {
        setFormData({
            id: page.id || page._id,
            username: page.username || '',
            title: page.title || '',
            topic: page.topic || '',
            pic: null
        });
        setModalMode('edit');
        setIsModalOpen(true);
    };

    const handleSubmitPage = async (e) => {
        e.preventDefault();
        if (!formData.username) {
            setErrorMessage('Username is required');
            return;
        }

        try {
            if (modalMode === 'create') {
                await meMiddleWare.createPage(
                    formData.username, formData.pic, formData.title, formData.topic, 'default', user.id
                );
            } else {
                await meMiddleWare.updatePage(
                    formData.id, formData.username, formData.pic, formData.title, formData.topic, 'default', user.id
                );
                
                // Мгновенное обновление UI (Optimistic Update)
                if (selectedPage && (selectedPage.id === formData.id || selectedPage._id === formData.id)) {
                    setSelectedPage(prev => ({
                        ...prev, 
                        username: formData.username, 
                        title: formData.title, 
                        topic: formData.topic,
                        media: formData.pic ? { url: URL.createObjectURL(formData.pic) } : prev.media
                    }));
                }
            }
            setIsModalOpen(false);
            await loadData();
        } catch (e) {
            setErrorMessage(e.response?.data?.error || `Failed to ${modalMode} page`);
        }
    };

    const confirmDeletePage = async () => {
        if (!pageToDelete) return;

        const res = await meMiddleWare.deletePage(pageToDelete);
        
        if (res.errorMessage) {
            setErrorMessage(res.errorMessage);
        } else {
            setPages(pages.filter(p => p.id !== pageToDelete && p._id !== pageToDelete));
            
            if (selectedPage && (selectedPage.id === pageToDelete || selectedPage._id === pageToDelete)) {
                setSelectedPage(null);
                setLinks([]);
            }
        }
        setPageToDelete(null);
    };

    const openUserModal = () => {
        setUserFormData({ name: user?.name || '', pic: null });
        setIsUserModalOpen(true);
    };

    const handleUserUpdate = async (e) => {
        e.preventDefault();
        const res = await meMiddleWare.updateUser(user.id, userFormData.name, userFormData.pic, null, null);
        if (res.errorMessage) {
            setErrorMessage(res.errorMessage);
        } else {
            if (userFormData.pic || userFormData.name) {
                setUser(prev => ({
                    ...prev,
                    name: userFormData.name || prev.name,
                    media: userFormData.pic ? { url: URL.createObjectURL(userFormData.pic) } : prev.media
                }));
            }
            setIsUserModalOpen(false);
            await loadData();
        }
    };

    const handleCredUpdate = async (e) => {
        e.preventDefault();
        if (!credFormData.email && !credFormData.password) {
            setIsCredModalOpen(false);
            setIsUserModalOpen(true);
            return;
        }

        const res = await meMiddleWare.updateUser(user.id, null, null, credFormData.email, credFormData.password);
        if (res.errorMessage) {
            setErrorMessage(res.errorMessage);
        } else {
            setIsCredModalOpen(false);
            setIsUserModalOpen(true);
            setCredFormData({ email: '', password: '' });
            await loadData();
        }
    };

    const handleDeleteAccount = async () => {
        const res = await meMiddleWare.deleteUser(user.id);
        if (res.errorMessage) {
            setErrorMessage(res.errorMessage);
        } else {
            window.location.href = '/me/logout';
        }
    };

    if (isLoading) return null;

return (
        <div className="me-page-container">
            <Helmet>
                <title>Personal page | Perfice</title>
            </Helmet>

            {errorMessage && (
                <AuthPopup message={errorMessage} onClose={() => setErrorMessage('')} />
            )}

            <PageModal 
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                modalMode={modalMode}
                formData={formData}
                setFormData={setFormData}
                onSubmit={handleSubmitPage}
                pages={pages}
            />

            <DeletePageModal 
                isOpen={!!pageToDelete}
                onClose={() => setPageToDelete(null)}
                onConfirm={confirmDeletePage}
            />

            <UserAccountModal 
                isOpen={isUserModalOpen}
                onClose={() => setIsUserModalOpen(false)}
                user={user}
                userFormData={userFormData}
                setUserFormData={setUserFormData}
                onSubmit={handleUserUpdate}
                onOpenCreds={() => { setIsUserModalOpen(false); setIsCredModalOpen(true); }}
                onOpenDeleteAccount={() => { setIsUserModalOpen(false); setIsDeleteUserModalOpen(true); }}
            />

            <CredentialsModal 
                isOpen={isCredModalOpen}
                onClose={() => { setIsCredModalOpen(false); setIsUserModalOpen(true); }}
                credFormData={credFormData}
                setCredFormData={setCredFormData}
                onSubmit={handleCredUpdate}
            />

            <DeleteAccountModal 
                isOpen={isDeleteUserModalOpen}
                onClose={() => { setIsDeleteUserModalOpen(false); setIsUserModalOpen(true); }}
                onConfirm={handleDeleteAccount}
            />

            <div 
                className={`sidebar-overlay ${isSidebarOpen ? 'open' : ''}`} 
                onClick={() => setIsSidebarOpen(false)}
            />

            <MeSidebar 
                user={user}
                pages={pages}
                selectedPage={selectedPage}
                handleSelectPage={(page) => {
                    handleSelectPage(page);
                    setIsSidebarOpen(false);
                }}
                openUserModal={openUserModal}
                openCreatePageModal={openCreatePageModal}
                openEditPageModal={openEditPageModal}
                setPageToDelete={setPageToDelete}
                isOpen={isSidebarOpen}
            />

            <div className="editor-wrapper">
                <header className="mobile-header">
                    <div style={{fontWeight: 700}}>Perfice</div>
                    <button 
                        className="mobile-menu-btn" 
                        onClick={() => setIsSidebarOpen(true)}
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="3" y1="12" x2="21" y2="12"></line>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <line x1="3" y1="18" x2="21" y2="18"></line>
                        </svg>
                    </button>
                </header>

                <MeEditor 
                    pages={pages}
                    selectedPage={selectedPage}
                    handleSelectPage={handleSelectPage}
                    links={links}
                    setLinks={setLinks}
                    setErrorMessage={setErrorMessage}
                    openCreatePageModal={openCreatePageModal}
                    openEditPageModal={openEditPageModal}
                    setPageToDelete={setPageToDelete}
                />
            </div>

            <MePreview 
                selectedPage={selectedPage}
                links={links}
            />
        </div>
    );
}