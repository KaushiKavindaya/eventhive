import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { loginUser } from '../services/api'; // We will create this next
import './AuthForm.css';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState({ type: '', text: '' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            const response = await loginUser({ email, password });
            setMessage({ type: 'success', text: response.data.message });
            // NEXT STEP: Store user data/token and redirect
            console.log('Logged in user:', response.data.user);
        } catch (error) {
            const errorMsg = error.response?.data?.message || 'Login failed. Please try again.';
            setMessage({ type: 'error', text: errorMsg });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <form className="auth-form" onSubmit={handleSubmit}>
                <h2>Welcome Back!</h2>
                {message.text && <p className={`message ${message.type}`}>{message.text}</p>}
                <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </div>
                <button type="submit" className="auth-button" disabled={loading}>
                    {loading ? 'Logging In...' : 'Login'}
                </button>
                <p className="auth-switch-link">
                    Don't have an account? <Link to="/signup">Sign up now</Link>
                </p>
            </form>
        </div>
    );
};

export default LoginPage;