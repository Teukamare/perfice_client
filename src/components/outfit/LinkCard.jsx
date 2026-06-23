import React from 'react';

export default function LinkCard({ link, handleUpdateLink, handleDeleteLink }) {
    return (
        <div className="lt-card">
            <div className="lt-drag-handle">⋮⋮</div>
            
            <div className="lt-content">
                <div className="lt-top">
                    <div className="lt-inputs">
                        <div className="lt-input-wrapper">
                            <input
                                type="text"
                                value={link.title}
                                placeholder="Title"
                                onChange={(e) => handleUpdateLink(link.id, 'title', e.target.value)}
                                className="lt-input-title"
                            />
                        </div>
                        <div className="lt-input-wrapper">
                            <input
                                type="text"
                                value={link.url}
                                placeholder="URL"
                                onChange={(e) => handleUpdateLink(link.id, 'url', e.target.value)}
                                className="lt-input-url"
                            />
                        </div>
                    </div>

                    <div className="lt-actions">
                        <label className="lt-toggle">
                            <input
                                type="checkbox"
                                checked={link.isActive}
                                onChange={(e) => handleUpdateLink(link.id, 'isActive', e.target.checked)}
                            />
                            <span className="lt-slider"></span>
                        </label>
                    </div>
                </div>

                <div className="lt-bottom">
                    <div className="lt-side"></div>
                    <button
                        className="lt-delete-btn"
                        onClick={() => handleDeleteLink(link.id)}
                        title="Удалить ссылку"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}