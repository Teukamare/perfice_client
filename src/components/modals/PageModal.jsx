import React from 'react';
import ForbbidenUser from '../../static/forbbiden_user.svg?react';

export default function PageModal({ 
    isOpen, 
    onClose, 
    modalMode, 
    formData, 
    setFormData, 
    onSubmit, 
    pages 
}) {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content" style={{maxWidth: '500px', backgroundColor: '#f3f3f1'}}>
                <h2 style={{marginBottom: '24px', fontSize: '24px'}}>{modalMode === 'create' ? 'Create New Page' : 'Edit Page'}</h2>
                
                <form onSubmit={onSubmit}>
                    <div className="page-main-section" style={{marginBottom: '24px', padding: '24px'}}>
                        <div className="lt-content" style={{flexDirection: 'row', alignItems: 'center', gap: '24px'}}>
                            
                            <div className="lt-inputs" style={{marginRight: '0'}}>
                                <div className="lt-input-wrapper" style={{marginBottom: '12px', borderBottom: '1px solid #eee', paddingBottom: '8px'}}>
                                    <input
                                        type="text"
                                        placeholder="Username (e.g. my_profile)"
                                        value={formData.username}
                                        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                        className="lt-input-title"
                                        style={{fontSize: '18px'}}
                                    />
                                </div>
                                <div className="lt-input-wrapper" style={{marginBottom: '12px', borderBottom: '1px solid #eee', paddingBottom: '8px'}}>
                                    <input
                                        type="text"
                                        placeholder="Page Title"
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                        className="lt-input-url"
                                        style={{color: '#333', fontSize: '15px'}}
                                    />
                                </div>
                                <div className="lt-input-wrapper">
                                    <input
                                        type="text"
                                        placeholder="Topic (e.g. Artist)"
                                        value={formData.topic}
                                        onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                                        className="lt-input-url"
                                    />
                                </div>
                            </div>

                            <div className="account-avatar-right">
                                <label className="avatar-upload-label" style={{margin: '0'}}>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => setFormData({ ...formData, pic: e.target.files[0] })}
                                        className="hidden-file-input"
                                    />
                                    {formData.pic ? (
                                        <img src={URL.createObjectURL(formData.pic)} alt="Preview" className="avatar-image" />
                                    ) : pages.find(p => (p.id || p._id) === formData.id)?.media?.url ? (
                                        <img src={pages.find(p => (p.id || p._id) === formData.id).media.url} alt="Page Avatar" className="avatar-image" />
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

                    <div className="modal-actions" style={{marginTop: '24px'}}>
                        <button type="button" onClick={onClose} className="btn-cancel" style={{fontWeight: '700'}}>Cancel</button>
                        <button type="submit" className="btn-submit" style={{fontWeight: '700'}}>{modalMode === 'create' ? 'Create' : 'Save'}</button>
                    </div>
                </form>
            </div>
        </div>
    );
}