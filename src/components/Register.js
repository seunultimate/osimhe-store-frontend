import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Register() {
    const navigate = useNavigate();
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [error, setError] = useState('');

    const handleRegister = () => {
        if (!firstName || !lastName || !email || !password || !confirmPassword) {
            setError('Please fill in all fields');
            return;
        }
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }
        setError('');
        alert('Account created successfully!');
        navigate('/login');
    };

    return (
        <div className="auth-container">
            <div className="auth-box">
                <h2>Create Account</h2>
                <p>Join Osimhe Store today</p>

                {error && <p className="error-msg">{error}</p>}

                <input type="text" placeholder="First Name" className="auth-input"
                       value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                <input type="text" placeholder="Last Name" className="auth-input"
                       value={lastName} onChange={(e) => setLastName(e.target.value)} />
                <input type="email" placeholder="Email Address" className="auth-input"
                       value={email} onChange={(e) => setEmail(e.target.value)} />

                <div className="password-wrapper">
                    <input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Password"
                        className="auth-input"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <span
                        className="toggle-password"
                        onClick={() => setShowPassword(!showPassword)}
                    >
            {showPassword ? '🙈' : '👁️'}
          </span>
                </div>

                <div className="password-wrapper">
                    <input
                        type={showConfirm ? 'text' : 'password'}
                        placeholder="Confirm Password"
                        className="auth-input"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                    <span
                        className="toggle-password"
                        onClick={() => setShowConfirm(!showConfirm)}
                    >
            {showConfirm ? '🙈' : '👁️'}
          </span>
                </div>

                <button className="auth-btn" onClick={handleRegister}>Register</button>

                <p className="auth-switch">
                    Already have an account?{' '}
                    <span onClick={() => navigate('/login')}>Login</span>
                </p>
            </div>
        </div>
    );
}

export default Register;