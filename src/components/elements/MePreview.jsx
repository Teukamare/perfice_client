import React from 'react';
import UserPageOverview from './UserPageOverview';

export default function MePreview({ selectedPage, links }) {
    if (!selectedPage) return null;

    const displayUrl = `${window.location.host}/${selectedPage.username}`;
    const targetUrl = `/${selectedPage.username}`;

    return (
        <aside className="preview-section">
            <div className="preview-container">
                
                <a 
                    href={targetUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="preview-page-link"
                >
                    <span>{displayUrl}</span>
                    
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
                        <polyline points="16 6 12 2 8 6"></polyline>
                        <line x1="12" y1="2" x2="12" y2="15"></line>
                    </svg>
                </a>

                <div className="phone-mockup">
                    <div className="phone-screen">
                        <UserPageOverview page={selectedPage} links={links} />
                    </div>
                </div>

            </div>
        </aside>
    );
}