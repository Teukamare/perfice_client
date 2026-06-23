import React from 'react';
import '../css/Simple.css';
import { Helmet, HelmetProvider } from 'react-helmet-async';

const Terms = () => {
    return (
        <div className='pnf-special'>
            <Helmet>
                <title>We are non-commercial! (Terms) | Perfice</title>
            </Helmet>
            <h2>Perfice project in not comertial project!</h2>
            <p>Perfice is a non-commercial project designed as a creative alternative to the popular service called <a href='https://linktr.ee'>Linktree</a>, from which it has borrowed many features.</p>
            <p>All rights reserved</p>
        </div>
    );
}

export default Terms;