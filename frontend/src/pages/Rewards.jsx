import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { rewardsService } from '../services/authService';

const Rewards = () => {
    const { user } = useAuth();
    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRewards = async () => {
            if (user?.userId) {
                try {
                    const response = await rewardsService.getUserSummary(user.userId);
                    setSummary(response.data);
                } catch (error) {
                    console.error('Error fetching rewards:', error);
                } finally {
                    setLoading(false);
                }
            }
        };
        fetchRewards();
    }, [user]);

    if (loading) {
        return (
            <div className="min-h-screen">
                <Navbar />
                <div className="container mx-auto px-6 py-20 text-center">
                    <div className="animate-pulse-slow text-2xl gradient-text">Loading...</div>
                </div>
            </div>
        );
    }

    const level = summary?.level || 1;
    const totalPoints = summary?.totalPoints || 0;
    const nextLevelPoints = level * 250;
    const progress = (totalPoints % nextLevelPoints) / nextLevelPoints * 100;

    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="container mx-auto px-6 py-8">
                <div className="glass-card mb-8">
                    <h1 className="text-4xl font-bold gradient-text">Your Achievements 🏆</h1>
                </div>

                {/* Level and Progress */}
                <div className="card mb-8 bg-gradient-to-br from-purple-50 to-blue-50">
                    <div className="text-center mb-6">
                        <div className="text-6xl mb-4">🎖️</div>
                        <h2 className="text-4xl font-bold gradient-text mb-2">Level {level}</h2>
                        <p className="text-xl text-gray-600">{totalPoints} Total Points</p>
                    </div>

                    <div className="max-w-md mx-auto">
                        <div className="flex justify-between text-sm text-gray-600 mb-2">
                            <span>Progress to Level {level + 1}</span>
                            <span>{Math.round(progress)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-4">
                            <div
                                className="bg-gradient-to-r from-blue-600 to-purple-600 h-4 rounded-full transition-all duration-500"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="card text-center">
                        <div className="text-4xl mb-3">⭐</div>
                        <div className="text-3xl font-bold gradient-text mb-1">{totalPoints}</div>
                        <div className="text-gray-600">Total Points</div>
                    </div>
                    <div className="card text-center">
                        <div className="text-4xl mb-3">🏅</div>
                        <div className="text-3xl font-bold gradient-text mb-1">
                            {summary?.rewards?.filter(r => r.badgeName).length || 0}
                        </div>
                        <div className="text-gray-600">Badges Earned</div>
                    </div>
                    <div className="card text-center">
                        <div className="text-4xl mb-3">🎯</div>
                        <div className="text-3xl font-bold gradient-text mb-1">{level}</div>
                        <div className="text-gray-600">Current Level</div>
                    </div>
                </div>

                {/* Badges */}
                {summary?.rewards && summary.rewards.length > 0 && (
                    <div className="card">
                        <h2 className="text-2xl font-bold mb-6 gradient-text">Your Badges & Achievements</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {summary.rewards.map((reward, idx) => (
                                <div key={idx} className="border border-gray-200 rounded-xl p-6 text-center hover:shadow-lg transition">
                                    <div className="text-5xl mb-4">
                                        {reward.badgeName ? '🏅' : '⭐'}
                                    </div>
                                    {reward.badgeName && (
                                        <h3 className="font-bold text-lg mb-2">{reward.badgeName}</h3>
                                    )}
                                    <div className="text-blue-600 font-semibold mb-2">
                                        +{reward.points} Points
                                    </div>
                                    <p className="text-gray-600 text-sm">{reward.achievement}</p>
                                    <p className="text-xs text-gray-400 mt-2">
                                        {new Date(reward.earnedAt).toLocaleDateString()}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Level Benefits */}
                <div className="card mt-8 bg-gradient-to-br from-blue-50 to-purple-50">
                    <h2 className="text-2xl font-bold mb-6 gradient-text">Level Benefits</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                            { level: 1, benefit: '🌟 Join the SkillFusion community' },
                            { level: 2, benefit: '💬 Unlock group chat features' },
                            { level: 3, benefit: '🎨 Customize your profile' },
                            { level: 4, benefit: '👑 Priority matching algorithm' },
                            { level: 5, benefit: '🚀 Featured teacher status' },
                            { level: 6, benefit: '💎 Exclusive mentor program' }
                        ].map((item, idx) => (
                            <div
                                key={idx}
                                className={`p-4 rounded-lg ${level >= item.level
                                        ? 'bg-green-100 border-2 border-green-500'
                                        : 'bg-gray-100 border-2 border-gray-300'
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <div className="text-2xl">{level >= item.level ? '✅' : '🔒'}</div>
                                    <div>
                                        <div className="font-semibold">Level {item.level}</div>
                                        <div className="text-sm text-gray-600">{item.benefit}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Rewards;
