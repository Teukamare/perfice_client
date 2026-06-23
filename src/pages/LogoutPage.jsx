import React, {useEffect} from "react";
import {useNavigate} from "react-router-dom";
import consts from "../utils/consts";
import authMiddleWare from "../middleware/authMiddleWare";
import { Helmet, HelmetProvider } from 'react-helmet-async';

const LogoutPage = () => {
    const navigate = useNavigate();

    useEffect(() => {
        authMiddleWare.logout();
        navigate(consts.LOGIN_ROUTE, {replace: true}); 
    }, [navigate]);

    return (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}>
            <Helmet>
                <title>Logging out</title>
            </Helmet>
            Logging out...
        </div>
    );
};

export default LogoutPage;