import React from 'react';

export default function DeletePageModal({ isOpen, onClose, onConfirm }) {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content" style={{textAlign: 'center'}}>
                <h2>Delete Page?</h2>
                <p style={{marginBottom: '24px', color: '#555'}}>Are you sure you want to delete this page? This action cannot be undone.</p>
                <div className="modal-actions" style={{justifyContent: 'center'}}>
                    <button onClick={onClose} className="btn-cancel">Cancel</button>
                    <button onClick={onConfirm} className="btn-submit" style={{backgroundColor: '#ff3b30'}}>Delete</button>
                </div>
            </div>
        </div>
    );
}