import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { USER_ROLES } from '../utils/constants';

const Signup = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'LEARNER',
        skillsOffered: '',
        skillsWanted: '',
        bio: '',
        availability: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const userData = {
                ...formData,
                skillsOffered: formData.skillsOffered ? JSON.stringify(formData.skillsOffered.split(',').map(s => s.trim())) : '[]',
                skillsWanted: formData.skillsWanted ? JSON.stringify(formData.skillsWanted.split(',').map(s => s.trim())) : '[]',
                availability: formData.availability ? JSON.stringify(formData.availability.split(',').map(s => s.trim())) : '[]'
            };

            await signup(userData);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.error || 'Signup failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const getPasswordStrength = (password) => {
        if (!password) return { strength: 0, label: '', color: '' };
        if (password.length < 6) return { strength: 1, label: 'Weak', color: 'text-red-500' };
        if (password.length < 10) return { strength: 2, label: 'Medium', color: 'text-yellow-500' };
        return { strength: 3, label: 'Strong', color: 'text-green-500' };
    };

    const passwordStrength = getPasswordStrength(formData.password);

    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
                    {/* Left side - Marketing */}
                    <div className="hidden lg:block animate-slide-in-left">
                        <h2 className="text-5xl font-bold mb-6 gradient-text">
                            Join SkillFusion Today!
                        </h2>
                        <p className="text-xl text-gray-100 mb-8">
                            Connect with thousands of learners and mentors worldwide. Start your journey to mastering new skills!
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-r  from-cyan-500 to-teal-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                                    1
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">Create Your Profile</h3>
                                    <p className="text-gray-300">Set up your account with your skills and interests</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                                    2
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">Find Perfect Matches</h3>
                                    <p className="text-gray-300">Our AI algorithm connects you with ideal learning partners</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-emerald-500 to-green-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                                    3
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">Start Learning</h3>
                                    <p className="text-gray-300">Book sessions, earn rewards, and grow your skills</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 p-6 glass-card">
                            <p className="text-sm font-semibold text-gray-700 mb-2">✨ Free Forever</p>
                            <p className="text-sm text-gray-600">No credit card required. Join 10,000+ active learners today!</p>
                        </div>
                    </div>

                    {/* Right side - Signup Form */}
                    <div className="card animate-slide-in-right hover-glow">
                        <h2 className="text-3xl font-bold mb-2 gradient-text">
                            Create Account
                        </h2>
                        <p className="text-gray-600 mb-6">Fill in your details to get started</p>

                        {error && (
                            <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded mb-6 animate-scale-in">
                                <p className="font-semibold">⚠️ Error</p>
                                <p>{error}</p>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Basic Info */}
                            <div className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">
                                            Full Name <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="input-field"
                                            placeholder="John Doe"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">
                                            Email <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="input-field"
                                            placeholder="john@example.com"
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">
                                        Password <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        className="input-field"
                                        placeholder="••••••••"
                                        minLength={6}
                                        required
                                    />
                                    {formData.password && (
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
                                        I want to <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        name="role"
                                        value={formData.role}
                                        onChange={handleChange}
                                        className="input-field"
                                        required
                                    >
                                        {USER_ROLES.map(role => (
                                            <option key={role} value={role}>{role}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Skills */}
                            <div className="border-t pt-4 space-y-4">
                                <h3 className="text-lg font-bold text-gray-800">Your Skills</h3>

                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">
                                        Skills I can teach
                                    </label>
                                    <input
                                        type="text"
                                        name="skillsOffered"
                                        value={formData.skillsOffered}
                                        onChange={handleChange}
                                        className="input-field"
                                        placeholder="e.g., React, Python, UI Design"
                                    />
                                    <p className="text-sm text-gray-500 mt-1">Separate with commas</p>
                                </div>

                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">
                                        Skills I want to learn
                                    </label>
                                    <input
                                        type="text"
                                        name="skillsWanted"
                                        value={formData.skillsWanted}
                                        onChange={handleChange}
                                        className="input-field"
                                        placeholder="e.g., Node.js, Machine Learning"
                                    />
                                    <p className="text-sm text-gray-500 mt-1">Separate with commas</p>
                                </div>
                            </div>

                            {/* Additional Info */}
                            <div className="border-t pt-4 space-y-4">
                                <h3 className="text-lg font-bold text-gray-800">About You</h3>

                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Bio</label>
                                    <textarea
                                        name="bio"
                                        value={formData.bio}
                                        onChange={handleChange}
                                        className="input-field"
                                        rows={3}
                                        placeholder="Tell us about yourself, your experience, and your learning goals..."
                                    />
                                </div>

                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">
                                        Availability
                                    </label>
                                    <input
                                        type="text"
                                        name="availability"
                                        value={formData.availability}
                                        onChange={handleChange}
                                        className="input-field"
                                        placeholder="e.g., Weekday Mornings, Weekend Afternoons"
                                    />
                                    <p className="text-sm text-gray-500 mt-1">Separate with commas</p>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="btn-primary w-full hover-glow text-lg"
                            >
                                {loading ? '🔄 Creating Account...' : '🚀 Create My Account'}
                            </button>
                        </form>

                        <p className="text-center mt-6 text-gray-600">
                            Already have an account?{' '}
                            <Link to="/login" className="text-cyan-400 font-semibold hover:text-cyan-300 transition">
                                Login here
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;
