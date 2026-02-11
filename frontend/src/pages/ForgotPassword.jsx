import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:9090/api';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await axios.post(`${API_URL}/auth/forgot-password`, { email });
            setSuccess(true);
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to send reset link. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="container mx-auto px-6 py-20">
                <div className="max-w-md mx-auto">
                    <div className="card animate-fade-in">
                        <h2 className="text-3xl font-bold text-center mb-4 gradient-text">
                            Forgot Password?
                        </h2>
                        <p className="text-center text-gray-600 mb-8">
                            No worries! Enter your email address and we'll send you a reset link.
                        </p>

                        {success ? (
                            <div className="animate-scale-in">
                                <div className="bg-green-50 border-l-4 border-green-500 text-green-700 px-4 py-4 rounded mb-6">
                                    <div className="flex items-center mb-2">
                                        <span className="text-2xl mr-2">✅</span>
                                        <p className="font-semibold">Check Your Email!</p>
                                    </div>
                                    <p className="text-sm">
                                        We've sent a password reset link to <strong>{email}</strong>.
                                        Please check your inbox and spam folder.
                                    </p>
                                </div>
                                <div className="text-center space-y-4">
                                    <p className="text-gray-600 text-sm">
                                        Didn't receive the email?
                                    </p>
                                    <button
                                        onClick={() => setSuccess(false)}
                                        className="text-cyan-500 font-semibold hover:text-cyan-400 transition"
                                    >
                                        Try again
                                    </button>
                                    <div className="pt-4">
                                        <Link to="/login" className="btn-primary inline-block px-8">
                                            Back to Login
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <>
                                {error && (
                                    <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded mb-6 animate-scale-in">
                                        <p className="font-semibold">⚠️ Error</p>
                                        <p>{error}</p>
                                    </div>
                                )}

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="input-field"
                                            placeholder="your@email.com"
                                            required
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="btn-primary w-full"
                                    >
                                        {loading ? '🔄 Sending...' : '📧 Send Reset Link'}
                                    </button>
                                </form>

                                <div className="text-center mt-8 space-y-4">
                                    <p className="text-gray-600">
                                        Remember your password?{' '}
                                        <Link to="/login" className="text-cyan-500 font-semibold hover:text-cyan-400 transition">
                                            Login here
                                        </Link>
                                    </p>
                                    <p className="text-gray-600">
                                        Don't have an account?{' '}
                                        <Link to="/signup" className="text-cyan-500 font-semibold hover:text-cyan-400 transition">
                                            Sign up
                                        </Link>
                                    </p>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
