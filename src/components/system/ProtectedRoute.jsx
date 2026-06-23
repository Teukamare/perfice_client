import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import consts from '../../utils/consts';
import authMiddleWare from '../../middleware/authMiddleWare';

const ProtectedRoute = ({ children }) => {
    const [isLoading, setIsLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                setIsAuthenticated(false);
                setIsLoading(false);
                return;
            }

            const response = await authMiddleWare.verify();

            if (response && !response.errorMessage) {
                setIsAuthenticated(true);
            }
            
            else {
                setIsAuthenticated(false);
            }
            
            setIsLoading(false);
        };

        checkAuth();
    }, []);

    if (isLoading) {
        return <div style={{display: 'flex', justifyContent: 'center', marginTop: '50px'}}>Checking authorization...</div>; 
    }

    if (!isAuthenticated) {
        return <Navigate to={consts.LOGIN_ROUTE} replace />;
    }

    return children;
};

export default ProtectedRoute;