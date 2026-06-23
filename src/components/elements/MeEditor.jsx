import React, { useRef } from 'react';
import LinkCard from '../outfit/LinkCard';
import meMiddleWare from '../../middleware/meMiddleWare';
import ForbbidenUser from '../../static/forbbiden_user.svg?react';

export default function MeEditor({
    pages,
    selectedPage,
    handleSelectPage,
    links,
    setLinks,
    setErrorMessage,
    openCreatePageModal,
    openEditPageModal,
    setPageToDelete
}) {
    const saveTimeoutRefs = useRef({});
    
    const idMapRefs = useRef({}); 
    const isCreatingRefs = useRef({}); 

    const handleAddLink = () => {
        const tempId = Date.now();
        const newLink = {
            id: tempId,
            title: '',
            url: '',
            isActive: true,
            pageId: selectedPage.id || selectedPage._id
        };
        setLinks([newLink, ...links]);
    };

    const handleDeleteLink = async (id) => {
        setLinks(links.filter((link) => link.id !== id));

        if (saveTimeoutRefs.current[id]) {
            clearTimeout(saveTimeoutRefs.current[id]);
        }

        const actualId = idMapRefs.current[id] || id;

        if (typeof actualId === 'string' || actualId < 1000000000000) {
            const response = await meMiddleWare.deleteLink(actualId);
            if (response && response.errorMessage) {
                setErrorMessage(response.errorMessage);
            }
        }
    };

    const handleUpdateLink = (id, field, value) => {
        setLinks((prevLinks) => {
            const newLinks = prevLinks.map((link) =>
                link.id === id ? { ...link, [field]: value } : link
            );

            const updatedLink = newLinks.find(l => l.id === id);

            if (saveTimeoutRefs.current[id]) {
                clearTimeout(saveTimeoutRefs.current[id]);
            }

            saveTimeoutRefs.current[id] = setTimeout(async function save() {
                const actualId = idMapRefs.current[id] || id;
                const isNewLink = typeof actualId === 'number' && actualId > 1000000000000;

                if (isNewLink && (!updatedLink.title.trim() || !updatedLink.url.trim())) {
                    return; 
                }

                if (updatedLink.url && updatedLink.url.trim() !== '') {
                    const urlPattern = /^(https?:\/\/)?([\w.-]+)\.([a-z.]{2,10})(\/[^\s]*)?$/i;
                    if (!urlPattern.test(updatedLink.url)) {
                        return;
                    }
                }

                if (isNewLink) {
                    if (isCreatingRefs.current[id]) {
                        saveTimeoutRefs.current[id] = setTimeout(save, 500);
                        return;
                    }

                    isCreatingRefs.current[id] = true;

                    const response = await meMiddleWare.createLink(
                        updatedLink.title, 
                        updatedLink.url, 
                        updatedLink.isActive, 
                        updatedLink.pageId
                    );

                    if (response.errorMessage) {
                        setErrorMessage(response.errorMessage);
                        isCreatingRefs.current[id] = false;
                    } else if (response.success || response.data) {
                        const realId = response.data?.id || response.data?._id;
                        
                        idMapRefs.current[id] = realId;
                        
                        isCreatingRefs.current[id] = false;

                        setLinks(currLinks => currLinks.map(l =>
                            l.id === id ? { ...l, id: realId } : l
                        ));
                    }
                } else {
                    const response = await meMiddleWare.updateLink(
                        actualId,
                        updatedLink.title, 
                        updatedLink.url,
                        updatedLink.isActive
                    );

                    if (response.errorMessage) {
                        setErrorMessage(response.errorMessage);
                    }
                }
            }, 1000);

            return newLinks;
        });
    };

    if (pages.length === 0) {
        return (
            <main className="editor-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div className="empty-state">
                    <h2>Create your first page</h2>
                    <button 
                        className="btn-add-link" 
                        onClick={openCreatePageModal}
                        style={{ maxWidth: '200px', margin: '0 auto' }}
                    >
                        Create
                    </button>
                </div>
            </main>
        );
    }

    if (!selectedPage) {
        return (
            <main className="editor-content">
                <div className="pages-menu">
                    <h1>Your Pages</h1>
                    <div className="pages-grid">
                        {pages.map((page) => {
                            const displayName = page.username || '';
                            return (
                                <div key={page.id || page._id} className="page-select-card" onClick={() => handleSelectPage(page)}>
                                    <h3>{page.title || (displayName ? displayName.charAt(0).toUpperCase() + displayName.slice(1) : 'Unnamed')}</h3>
                                    <p>@{displayName}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="editor-content">
            <header className="editor-header">
                <h1>Links</h1>
            </header>

            <div className="profile-section">
                <div className="profile-info">
                    <h3>{selectedPage.title || `@${selectedPage.username}`}</h3>
                    <p>{selectedPage.topic || 'No topic added'}</p>
                    
                    <div style={{ marginTop: '16px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <button 
                            onClick={() => openEditPageModal(selectedPage)} 
                            style={{ background: '#f3f3f1', border: 'none', padding: '8px 16px', borderRadius: '20px', cursor: 'pointer', fontWeight: '600', fontSize: '13px' }}>
                            Edit Page
                        </button>
                        <button 
                            onClick={() => setPageToDelete(selectedPage.id || selectedPage._id)} 
                            style={{ background: 'rgba(255, 59, 48, 0.1)', color: '#ff3b30', border: 'none', padding: '8px 16px', borderRadius: '20px', cursor: 'pointer', fontWeight: '600', fontSize: '13px' }}>
                            Delete Page
                        </button>
                    </div>
                </div>
                <div className="profile-avatar">
                    {selectedPage.media && selectedPage.media.url ? (
                        <img src={selectedPage.media.url} alt="Profile" className="avatar-image" />
                    ) : (
                        <div className="avatar-placeholder">
                            <ForbbidenUser className="forbbiden-avatar"></ForbbidenUser>
                        </div>
                    )}
                </div>
            </div>

            <button className="btn-add-link" onClick={handleAddLink}>
                + Add
            </button>

            <div className="links-list">
                {links.map((link) => (
                    <LinkCard
                        key={link.id}
                        link={link}
                        handleUpdateLink={handleUpdateLink}
                        handleDeleteLink={handleDeleteLink}
                    />
                ))}
            </div>
        </main>
    );
}