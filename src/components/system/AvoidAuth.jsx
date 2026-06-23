import React, {useState, useEffect} from 'react';
import {Navigate} from 'react-router-dom';
import authMiddleWare from '../../middleware/authMiddleWare';

const AvoidAuth = ({children}) => {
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
                localStorage.removeItem('token');
                setIsAuthenticated(false);
            }
            
            setIsLoading(false);
        };

        checkAuth();
    }, []);

    if (isLoading) {
        return <div style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}>Loading...</div>; 
    }

    if (isAuthenticated) {
        return <Navigate to={'/me'} replace />;
    }

    return children;
};

export default AvoidAuth;