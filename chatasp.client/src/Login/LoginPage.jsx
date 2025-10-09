import { useState } from 'react';
import axios from 'axios';
//import ChatApp from './ChatApp';
//import AdminPanel from './AdminPanel';
import RegisterPage from './RegisterPage';

function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState(null);
    const [token, setToken] = useState(null);
    const [showRegister, setShowRegister] = useState(false);
    const [error, setError] = useState('');

    const login = async () => {
        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', { username, password });
            setRole(res.data.role);
            setToken(res.data.token);
            setError('');
        } catch (err) {
            setError(err.response?.data || 'Login failed');
        }
    };

    if (showRegister) {
        return <RegisterPage onRegisterSuccess={() => setShowRegister(false)} />;
    }

    if (!role) {
        return (
            <div style={{ maxWidth: '300px', margin: 'auto' }}>
                <h2>Login</h2>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                <input
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    style={{ width: '100%', marginBottom: '10px' }}
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ width: '100%', marginBottom: '10px' }}
                />
                <button onClick={login} style={{ width: '100%' }}>Login</button>
                <p style={{ marginTop: '10px', textAlign: 'center' }}>
                    Don't have an account? <span style={{ color: 'blue', cursor: 'pointer' }} onClick={() => setShowRegister(true)}>Register</span>
                </p>
            </div>
        );
    }

    
    return role === 'admin'
        ? <AdminPanel token={token} />
        : <ChatApp token={token} username={username} />;
}

export default LoginPage;
