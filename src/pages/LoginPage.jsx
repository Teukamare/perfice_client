import React, {useState} from 'react';
import '../css/Auth.css';
import LogoText from '../static/logo_text.svg?react';
import authMiddleWare from '../middleware/authMiddleWare';
import AuthPopup from '../components/outfit/AuthPopup';
import {useNavigate} from 'react-router-dom';
import { Helmet, HelmetProvider } from 'react-helmet-async';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        const response = await authMiddleWare.login(email, password);
        setIsLoading(false);

        if (response && response.errorMessage) {
                setErrorMessage(response.errorMessage);
        }

        if (response && response.message === 'Ok') {
            navigate('/me', { replace: true });
        }
    };


    return (
        <div className="auth-page">
            <Helmet>
                <title>Login | Perfice</title>
            </Helmet>
            <AuthPopup message={errorMessage} onClose={() => setErrorMessage('')}/>
            <header className="auth-header">
                <LogoText className="logo-text" color="black"></LogoText>
            </header>

            <main className="auth-main">
                <h1 className="auth-title">Welcome back</h1>
                <p className="auth-subtitle">Log in to your Perfice</p>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <input 
                        type="email" 
                        placeholder="Email" 
                        className="auth-input"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <input 
                        type="password" 
                        placeholder="Passsword" 
                        className="auth-input" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    
                    <button 
                        type="submit"
                        className="btn-primary"
                        disabled={!email || !password || isLoading}
                    >
                        {isLoading ? 'Loading...' : 'Continue'}
                    </button>
                </form>
                
                <p className="auth-footer">
                    Don't have an account? <a href="/me/reg">Sign up</a>
                </p>
            </main>
        </div>
    );
}

export default LoginPage;