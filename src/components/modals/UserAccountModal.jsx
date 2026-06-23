import React from 'react';
import ForbbidenUser from '../../static/forbbiden_user.svg?react';

export default function UserAccountModal({ 
    isOpen, 
    onClose, 
    user, 
    userFormData, 
    setUserFormData, 
    onSubmit, 
    onOpenCreds, 
    onOpenDeleteAccount 
}) {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content" style={{maxWidth: '500px', backgroundColor: '#f3f3f1'}}>
                <h2 style={{marginBottom: '24px', fontSize: '24px'}}>My Account</h2>
                
                <form onSubmit={onSubmit}>
                    <div className="account-main-section" style={{marginBottom: '24px', padding: '24px'}}>
                        <div className="lt-content" style={{flexDirection: 'row', alignItems: 'center', gap: '24px'}}>
                            
                            <div className="lt-inputs" style={{marginRight: '0'}}>
                                <div className="lt-input-wrapper" style={{marginBottom: '12px', borderBottom: '1px solid #eee', paddingBottom: '8px'}}>
                                    <input
                                        type="text"
                                        placeholder="Your Name"
                                        value={userFormData.name}
                                        onChange={(e) => setUserFormData({ ...userFormData, name: e.target.value })}
                                        className="lt-input-title"
                                        style={{fontSize: '18px'}}
                                    />
                                </div>
                                <div className="lt-input-wrapper">
                                    <input
                                        type="text"
                                        value={user?.email || ''}
                                        readOnly
                                        className="lt-input-url"
                                        style={{cursor: 'not-allowed', color: '#888'}}
                                        title="Email is static and cannot be changed here"
                                    />
                                </div>
                            </div>

                            <div className="account-avatar-right">
                                <label className="avatar-upload-label" style={{margin: '0'}}>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => setUserFormData({ ...userFormData, pic: e.target.files[0] })}
                                        className="hidden-file-input"
                                    />
                                    {userFormData.pic ? (
                                        <img src={URL.createObjectURL(userFormData.pic)} alt="Preview" className="avatar-image" />
                                    ) : user?.media?.url ? (
                                        <img src={user.media.url} alt="User Avatar" className="avatar-image" />
                                    ) : (
                                        <div className="avatar-placeholder">
                                            <ForbbidenUser className="forbbiden-avatar"></ForbbidenUser>
                                        </div>
                                    )}
                                    <div className="avatar-overlay">Upload</div>
                                </label>
                            </div>
                        </div>
                    </div>

                    <div className="account-actions-stack">
                        <button type="button" onClick={onOpenCreds} className="btn-account-action">
                            Change email and password
                        </button>
                        <button type="button" onClick={() => window.location.href = '/me/logout'} className="btn-account-action">
                            Logout
                        </button>
                        <button type="button" onClick={onOpenDeleteAccount} className="btn-account-action btn-account-delete">
                            Delete account
                        </button>
                    </div>

                    <div className="modal-actions" style={{marginTop: '24px'}}>
                        <button type="button" onClick={onClose} className="btn-cancel" style={{fontWeight: '700'}}>Close</button>
                        <button type="submit" className="btn-submit" style={{fontWeight: '700'}}>Save Changes</button>
                    </div>
                </form>
            </div>
        </div>
    );
}