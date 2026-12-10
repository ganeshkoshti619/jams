
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, BriefcaseBusiness, Users, ShieldCheck } from 'lucide-react'
import { login } from '../../services/authService'
import './Login.css'

function Login() {
    const navigate = useNavigate()

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            await login(username, password)
            navigate('/dashboard', { replace: true })
        } catch (error) {
            setError(error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="login-page">

            <div className="login-brand-panel">
                <div className="login-brand">
                    <div className="login-brand-icon">
                        <BriefcaseBusiness size={27} />
                    </div>
                    <span>JAMS</span>
                </div>

                <div className="login-brand-content">
                    <span className="login-tagline">RECRUITMENT MANAGEMENT</span>

                    <h1>Building better teams starts here.</h1>

                    <p>
                        Manage your recruitment operations, connect with
                        talent, and make smarter hiring decisions through
                        one unified platform.
                    </p>

                    <div className="login-features">
                        <div>
                            <Users size={20} />
                            <span>Candidate Management</span>
                        </div>
                        <div>
                            <BriefcaseBusiness size={20} />
                            <span>Job & Application Tracking</span>
                        </div>
                        <div>
                            <ShieldCheck size={20} />
                            <span>Secure Access Management</span>
                        </div>
                    </div>
                </div>

                <div className="login-brand-footer">
                    Enterprise Job Application Management System
                </div>
            </div>

            <div className="login-form-panel">
                <form className="login-form" onSubmit={handleSubmit}>
                    <div className="login-form-heading">
                        <span>WELCOME BACK</span>
                        <h2>Sign in to JAMS</h2>
                        <p>Enter your account details to continue.</p>
                    </div>

                    {error && (
                        <div className="login-error">
                            {error}
                        </div>
                    )}

                    <div className="login-field">
                        <label htmlFor="username">Username</label>
                        <input
                            id="username"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter your username"
                            autoComplete="username"
                            required
                        />
                    </div>

                    <div className="login-field">
                        <label htmlFor="password">Password</label>

                        <div className="password-input-wrapper">
                            <input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                autoComplete="current-password"
                                required
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                            >
                                {showPassword
                                    ? <EyeOff size={19} />
                                    : <Eye size={19} />
                                }
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="login-submit"
                        disabled={loading}
                    >
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>

                    <div className="login-security-note">
                        <ShieldCheck size={16} />
                        <span>Your account is protected with secure authentication.</span>
                    </div>
                </form>

                <div className="login-copyright">
                    © {new Date().getFullYear()} JAMS. All rights reserved.
                </div>
            </div>

        </div>
    )
}

export default Login
