import React from "react";
import {useNavigate} from "react-router-dom";
import '../css/Simple.css';

const Intro = () => {
    const navigate = useNavigate();

    return (
        <div className='pnf-special'>
            <h1>Join to Perfice</h1>
            <p>Perfice is a free tool for creating a personalized one-page profile and storing public links</p>
            <div className="center">
                <button onClick={() => navigate('/me/login', { replace: true })}>
                    Get started
                </button>
            </div>
        </div>
    );
}

export default Intro;