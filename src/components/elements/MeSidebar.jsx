import React, { useState } from 'react';
import LogoText from '../../static/logo_text.svg?react';
import ForbbidenUser from '../../static/forbbiden_user.svg?react';

export default function MeSidebar({
    user,
    pages,
    selectedPage,
    handleSelectPage,
    openUserModal,
    openCreatePageModal,
    openEditPageModal,
    setPageToDelete,
    isOpen
}) {
    const [activeDropdown, setActiveDropdown] = useState(null);

    return (
        <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
            <div className="sidebar-logo">
                <LogoText className="logo-text" color="black"></LogoText>
            </div>
            <nav className="sidebar-nav">
                <div className="nav-title">Account</div>
                <div 
                    className="nav-item" 
                    onClick={openUserModal}
                    style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', padding: '12px 16px' }}
                >
                    <div style={{width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#eee', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden'}}>
                        {user?.media?.url ? (
                            <img src={user.media.url} alt="User Avatar" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                        ) : (
                            <span style={{fontSize: '16px'}}><ForbbidenUser className="forbbiden-avatar16"></ForbbidenUser></span>
                        )}
                    </div>
                    <span style={{fontWeight: '600', color: '#111'}}>{user?.name || user?.username || 'User'}</span>
                </div>
                
                <div className="nav-title" style={{marginTop: '24px'}}>My Pages</div>
                {pages.map((page) => {
                    const pageId = page.id || page._id;
                    const isSelected = selectedPage && (selectedPage.id === pageId || selectedPage._id === pageId);
                    
                    return (
                        <div key={pageId} className={`nav-item ${isSelected ? 'active' : ''}`} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingRight: '8px' }}>
                            <div onClick={() => handleSelectPage(page)} style={{ flex: 1, cursor: 'pointer' }}>
                                @{page.username}
                            </div>
                            
                            <div style={{ position: 'relative' }}>
                                <button 
                                    onClick={() => setActiveDropdown(activeDropdown === pageId ? null : pageId)} 
                                    style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px', color: '#888', padding: '0 8px' }}
                                >
                                    ⋮
                                </button>
                                
                                {activeDropdown === pageId && (
                                    <div style={{ position: 'absolute', right: '0', top: '100%', background: '#fff', border: '1px solid #eee', borderRadius: '12px', padding: '8px', zIndex: 10, boxShadow: '0 4px 12px rgba(0,0,0,0.1)', minWidth: '100px' }}>
                                        <button onClick={() => openEditPageModal(page)} style={{ display: 'block', width: '100%', background: 'none', border: 'none', padding: '8px', cursor: 'pointer', textAlign: 'left', fontWeight: '500' }}>Edit</button>
                                        <button onClick={() => { setPageToDelete(pageId); setActiveDropdown(null); }} style={{ display: 'block', width: '100%', background: 'none', border: 'none', padding: '8px', cursor: 'pointer', textAlign: 'left', color: '#ff3b30', fontWeight: '500' }}>Delete</button>
                                    </div>
                                )}
                            </div>
                        </div>
                    )
                })}
                <div
                    className="nav-item create-nav"
                    onClick={openCreatePageModal}
                    style={{ cursor: 'pointer', color: '#8129D9', fontWeight: 'bold' }}
                >
                    + Add Page
                </div>
            </nav>
        </aside>
    );
}