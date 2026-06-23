import React from 'react';

export default function CredentialsModal({ 
    isOpen, 
    onClose, 
    credFormData, 
    setCredFormData, 
    onSubmit 
}) {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h2>Change Credentials</h2>
                <form onSubmit={onSubmit}>
                    <p style={{fontSize: '14px', color: '#777', marginBottom: '16px'}}>Leave blank if you do not want to change a specific field.</p>
                    <input
                        type="email"
                        placeholder="New Email"
                        value={credFormData.email}
                        onChange={(e) => setCredFormData({ ...credFormData, email: e.target.value })}
                        className="modal-input"
                    />
                    <input
                        type="password"
                        placeholder="New Password"
                        value={credFormData.password}
                        onChange={(e) => setCredFormData({ ...credFormData, password: e.target.value })}
                        className="modal-input"
                    />
                    <div className="modal-actions">
                        <button type="button" onClick={onClose} className="btn-cancel">Back</button>
                        <button type="submit" className="btn-submit">Update Credentials</button>
                    </div>
                </form>
            </div>
        </div>
    );
}