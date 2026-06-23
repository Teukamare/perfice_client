import React, { useEffect } from 'react';
import '../../css/Auth.css';

const AuthPopup = ({ message, onClose }) => {
    useEffect(() => {
        if (!message) return;

        const timer = setTimeout(() => {
            onClose();
        }, 4000);

        return () => clearTimeout(timer);
        
    }, [message, onClose]);

    if (!message) return null;

    return (
        <div className="error-popup">
            {message}
        </div>
    );
};

export default AuthPopup;