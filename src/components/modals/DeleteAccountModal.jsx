import React from 'react';

export default function DeleteAccountModal({ isOpen, onClose, onConfirm }) {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content" style={{textAlign: 'center'}}>
                <h2>Delete Account?</h2>
                <p style={{marginBottom: '24px', color: '#555'}}>Are you sure you want to completely delete your account? This action is permanent and will delete all your pages and links.</p>
                <div className="modal-actions" style={{justifyContent: 'center'}}>
                    <button onClick={onClose} className="btn-cancel">Cancel</button>
                    <button onClick={onConfirm} className="btn-submit" style={{backgroundColor: '#ff3b30'}}>Yes, Delete Account</button>
                </div>
            </div>
        </div>
    );
}