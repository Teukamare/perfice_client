import React from 'react';
import '../css/Simple.css';
import { Helmet, HelmetProvider } from 'react-helmet-async';

const NotFoundPage = () => {
    return (
        <div className='pnf-special'>
            <Helmet>
                <title>Page not found | Perfice</title>
            </Helmet>
            <h2>The page you're looking for doesn't exist</h2>
            <p>You also can set your username or use this <a href='./me/login'>here</a></p>
        </div>
    );
}

export default NotFoundPage;