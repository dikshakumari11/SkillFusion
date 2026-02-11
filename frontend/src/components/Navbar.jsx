import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();

    return (
        <nav className="bg-slate-900/80 backdrop-blur-md shadow-lg shadow-purple-500/10 sticky top-0 z-50 border-b border-purple-500/20">
            <div className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    <Link to="/" className="flex items-center space-x-3">
                        <div className="relative w-10 h-10">
                            {/* Modern connection nodes logo */}
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full opacity-20 animate-pulse-slow"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
                                    {/* Network nodes representing skill connections */}
                                    <circle cx="20" cy="8" r="3" className="fill-purple-400" />
                                    <circle cx="32" cy="20" r="3" className="fill-pink-400" />
                                    <circle cx="20" cy="32" r="3" className="fill-rose-400" />
                                    <circle cx="8" cy="20" r="3" className="fill-purple-500" />
                                    <circle cx="20" cy="20" r="4" className="fill-gradient-to-r from-purple-500 to-pink-500" />
                                    {/* Connection lines */}
                                    <line x1="20" y1="8" x2="20" y2="16" stroke="url(#grad1)" strokeWidth="1.5" />
                                    <line x1="20" y1="24" x2="20" y2="32" stroke="url(#grad1)" strokeWidth="1.5" />
                                    <line x1="24" y1="20" x2="32" y2="20" stroke="url(#grad1)" strokeWidth="1.5" />
                                    <line x1="8" y1="20" x2="16" y2="20" stroke="url(#grad1)" strokeWidth="1.5" />
                                    <defs>
                                        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#a855f7" />
                                            <stop offset="100%" stopColor="#ec4899" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                            </div>
                        </div>
                        <span className="text-2xl font-bold text-white">SkillFusion</span>
                    </Link>

                    <div className="hidden md:flex items-center space-x-8">
                        {user ? (
                            <>
                                <Link to="/dashboard" className="text-white hover:text-pink-400 font-medium transition">
                                    Dashboard
                                </Link>
                                <Link to="/skills" className="text-white hover:text-pink-400 font-medium transition">
                                    Find Skills
                                </Link>
                                <Link to="/sessions" className="text-white hover:text-pink-400 font-medium transition">
                                    My Sessions
                                </Link>
                                <Link to="/chat" className="text-white hover:text-pink-400 font-medium transition">
                                    Chat
                                </Link>
                                <Link to="/rewards" className="text-white hover:text-pink-400 font-medium transition">
                                    Rewards
                                </Link>
                                <Link to="/profile" className="text-white hover:text-pink-400 font-medium transition">
                                    Profile
                                </Link>
                                <button onClick={logout} className="btn-secondary">
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/" className="text-white hover:text-pink-400 font-medium transition">
                                    Home
                                </Link>
                                <a href="#features" className="text-white hover:text-pink-400 font-medium transition">
                                    Features
                                </a>
                                <a href="#how-it-works" className="text-white hover:text-pink-400 font-medium transition">
                                    How It Works
                                </a>
                                <Link to="/skills" className="text-white hover:text-pink-400 font-medium transition">
                                    Browse Skills
                                </Link>
                                <Link to="/login" className="text-white hover:text-pink-400 font-medium transition">
                                    Login
                                </Link>
                                <Link to="/signup" className="btn-primary">
                                    Sign Up
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
