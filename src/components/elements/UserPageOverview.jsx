import React from 'react';
import '../../css/UserPage.css';
import ForbbidenUser from '../../static/forbbiden_user.svg?react';

export default function UserPageOverview({page, links}) {
    if (!page) return null;

    const avatarUrl = page.media?.url;

    return (
        <div className="user-page-root">
            <div className="user-page-content">
                
                {avatarUrl && (
                    <div className="user-page-bg-container">
                        <div 
                            className="user-page-blurred-bg" 
                            style={{ backgroundImage: `url(${avatarUrl})` }}
                        />
                        <div className="user-page-bg-overlay" />
                    </div>
                )}

                <div className="user-page-inner">
                    <div className="user-page-profile">
                        <div className="user-page-avatar">
                            {avatarUrl ? (
                                <img src={avatarUrl} alt="Profile" className="user-page-avatar-img" />
                            ) : (
                                <span className="user-page-avatar-placeholder">
                                    <ForbbidenUser stroke="white" className="forbbiden-avatar" color="#e6e6e6"></ForbbidenUser>
                                </span>
                            )}
                        </div>
                        <h2 className="user-page-title">{`@${page.username}`}</h2>
                    </div>
                    
                    <div className="user-page-links">
                        {links.filter(link => link.isActive).map(link => {
                            const formatExternalUrl = (url) => {
                                if (!url) return '#';
                                if (/^(https?:\/\/|mailto:)/i.test(url)) return url;
                                return `https://${url}`;
                            };

                            return (
                                <a
                                    key={link.id}
                                    href={formatExternalUrl(link.url)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="user-page-link-btn"
                                >
                                    {link.title || 'Untitled'}
                                </a>
                            );
                        })}
                    </div>
                </div>

                <footer className="user-page-footer">
                    <a href="/" className="user-page-powered">
                        Powered by <strong>Perfice</strong>
                    </a>
                    <div className="user-page-footer-links">
                        <a href="./me/terms">Terms</a>
                        <a href="./me/terms">Policy</a>
                        <a href="/">More from perfice</a>
                    </div>
                </footer>

            </div>
        </div>
    );
}