import React, {useState} from 'react';
import '../css/Auth.css';
import LogoText from '../static/logo_text.svg?react';
import authMiddleWare from '../middleware/authMiddleWare';
import AuthPopup from '../components/outfit/AuthPopup';
import {useNavigate} from 'react-router-dom';
import { Helmet, HelmetProvider } from 'react-helmet-async';

const RegPage = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [agreed, setAgreed] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        const response = await authMiddleWare.register(name, email, password);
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
                <title>Register | Perfice</title>
            </Helmet>
            <AuthPopup message={errorMessage} onClose={() => setErrorMessage('')}/>
            <header className="auth-header">
                <LogoText className="logo-text" fill="black" />
            </header>

            <main className="auth-main">
                <h1 className="auth-title">Join Perfice page tools</h1>
                <p className="auth-subtitle">Sign up for free!</p>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <input 
                        type="text" 
                        placeholder="Name" 
                        className="auth-input" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <input 
                        type="email" 
                        placeholder="Email" 
                        className="auth-input" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <input 
                        type="password" 
                        placeholder="Password" 
                        className="auth-input" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    
                    <label className="checkbox-label">
                        <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)}/>
                        <span>I agree to receive offers, news and updates from Perfice.</span>
                    </label>

                    <button 
                        type="submit" 
                        className="btn-primary" 
                        disabled={!email || !password || !name}
                    >
                        {isLoading ? 'Loading...' : 'Continue'}
                    </button>
                </form>

                <p className="terms-text">
                    By clicking <strong>Create account</strong>, you agree to Perfice's <a href="/me/terms">terms</a> and to receive offers, news and updates.
                </p>

                <p className="auth-footer" style={{ marginTop: '32px' }}>
                    Already have an account? <a href="/me/login">Log in</a>
                </p>
            </main>
        </div>
    );
}

export default RegPage;