import { useState } from 'react';
import axios from 'axios';

function RegisterPage({ onRegisterSuccess }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');

    const register = async () => {
        try {
            await axios.post('http://localhost:5000/api/auth/register', { username, password });
            onRegisterSuccess(username);
        } catch (err) {
            setError(err.response.data);
        }
    };

    return (
        <div className="RegisterDiv">
            <h2>Register</h2>
            <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
            <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
            <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
            <button className="RegisterButton" onClick={register}>Register</button>
        </div>
    );
}

export default RegisterPage;
