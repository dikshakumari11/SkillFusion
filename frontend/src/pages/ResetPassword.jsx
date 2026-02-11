import { useState, useEffect } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:9090/api';

const ResetPassword = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const token = searchParams.get('token');

    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [validating, setValidating] = useState(true);
    const [isValidToken, setIsValidToken] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const validateToken = async () => {
            if (!token) {
                setIsValidToken(false);
                setValidating(false);
                return;
            }

            try {
                const response = await axios.get(`${API_URL}/auth/validate-token?token=${token}`);
                setIsValidToken(response.data.valid);
            } catch (err) {
                setIsValidToken(false);
            } finally {
                setValidating(false);
            }
        };

        validateToken();
    }, [token]);

    const getPasswordStrength = (password) => {
        if (!password) return { strength: 0, label: '', color: '' };
        if (password.length < 6) return { strength: 1, label: 'Weak', color: 'text-red-500' };
        if (password.length < 10) return { strength: 2, label: 'Medium', color: 'text-yellow-500' };
        return { strength: 3, label: 'Strong', color: 'text-green-500' };
    };

    const passwordStrength = getPasswordStrength(password);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        setLoading(true);

        try {
            await axios.post(`${API_URL}/auth/reset-password`, { token, password });
            setSuccess(true);
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to reset password. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (validating) {
        return (
            <div className="min-h-screen">
                <Navbar />
                <div className="container mx-auto px-6 py-20">
                    <div className="max-w-md mx-auto text-center">
                        <div className="card animate-pulse">
                            <div className="text-4xl mb-4">🔄</div>
                            <p className="text-gray-600">Validating reset link...</p>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (!token || !isValidToken) {
        return (
            <div className="min-h-screen">
                <Navbar />
                <div className="container mx-auto px-6 py-20">
                    <div className="max-w-md mx-auto">
                        <div className="card animate-fade-in text-center">
                            <div className="text-6xl mb-4">⚠️</div>
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">
                                Invalid or Expired Link
                            </h2>
                            <p className="text-gray-600 mb-6">
                                This password reset link is invalid or has expired.
                                Please request a new one.
                            </p>
                            <div className="space-y-4">
                                <Link to="/forgot-password" className="btn-primary w-full block">
                                    Request New Reset Link
                                </Link>
                                <Link to="/login" className="text-cyan-500 font-semibold hover:text-cyan-400 transition block">
                                    Back to Login
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="container mx-auto px-6 py-20">
                <div className="max-w-md mx-auto">
                    <div className="card animate-fade-in">
                        {success ? (
                            <div className="text-center animate-scale-in">
                                <div className="text-6xl mb-4">🎉</div>
                                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                                    Password Reset Successful!
                                </h2>
                                <p className="text-gray-600 mb-6">
                                    Your password has been successfully reset.
                                    You can now login with your new password.
                                </p>
                                <button
                                    onClick={() => navigate('/login')}
                                    className="btn-primary w-full"
                                >
                                    🚀 Go to Login
                                </button>
                            </div>
                        ) : (
                            <>
                                <h2 className="text-3xl font-bold text-center mb-4 gradient-text">
                                    Reset Your Password
                                </h2>
                                <p className="text-center text-gray-600 mb-8">
                                    Enter your new password below.
                                </p>

                                {error && (
                                    <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded mb-6 animate-scale-in">
                                        <p className="font-semibold">⚠️ Error</p>
                                        <p>{error}</p>
                                    </div>
                                )}

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">
                                            New Password
                                        </label>
                                        <input
                                            type="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="input-field"
                                            placeholder="••••••••"
                                            minLength={6}
                                            required
                                        />
                                        {password && (
                                            <div className="mt-2">
                                                <div className="flex items-center gap-2">
                                                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                                                        <div
                                                            className={`h-full transition-all duration-300 ${passwordStrength.strength === 1 ? 'bg-red-500 w-1/3' :
                                                                    passwordStrength.strength === 2 ? 'bg-yellow-500 w-2/3' :
                                                                        'bg-green-500 w-full'
                                                                }`}
                                                        ></div>
                                                    </div>
                                                    <span className={`text-sm font-semibold ${passwordStrength.color}`}>
                                                        {passwordStrength.label}
                                                    </span>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">
                                            Confirm New Password
                                        </label>
                                        <input
                                            type="password"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            className="input-field"
                                            placeholder="••••••••"
                                            minLength={6}
                                            required
                                        />
                                        {confirmPassword && password && (
                                            <p className={`mt-2 text-sm ${password === confirmPassword ? 'text-green-500' : 'text-red-500'
                                                }`}>
                                                {password === confirmPassword ? '✓ Passwords match' : '✗ Passwords do not match'}
                                            </p>
                                        )}
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="btn-primary w-full"
                                    >
                                        {loading ? '🔄 Resetting...' : '🔐 Reset Password'}
                                    </button>
                                </form>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResetPassword;
