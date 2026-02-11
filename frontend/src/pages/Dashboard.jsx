import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { sessionService, rewardsService } from '../services/authService';

const Dashboard = () => {
    const { user } = useAuth();
    const [upcomingSessions, setUpcomingSessions] = useState([]);
    const [rewards, setRewards] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            if (user?.userId) {
                try {
                    const [sessionsRes, rewardsRes] = await Promise.all([
                        sessionService.getUpcomingSessions(user.userId),
                        rewardsService.getUserSummary(user.userId)
                    ]);
                    setUpcomingSessions(sessionsRes.data);
                    setRewards(rewardsRes.data);
                } catch (error) {
                    console.error('Error fetching dashboard data:', error);
                } finally {
                    setLoading(false);
                }
            }
        };
        fetchData();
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

    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="container mx-auto px-6 py-8">
                {/* Welcome Header */}
                <div className="glass-card mb-8 animate-fade-in">
                    <h1 className="text-4xl font-bold mb-2">Welcome back, {user?.name}! 👋</h1>
                    <p className="text-gray-600">Ready to learn or teach something new today?</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                        <div className="text-3xl font-bold">{rewards?.totalPoints || 0}</div>
                        <div className="text-blue-100">Total Points</div>
                    </div>
                    <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                        <div className="text-3xl font-bold">Level {rewards?.level || 1}</div>
                        <div className="text-purple-100">Current Level</div>
                    </div>
                    <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
                        <div className="text-3xl font-bold">{upcomingSessions.length}</div>
                        <div className="text-green-100">Upcoming Sessions</div>
                    </div>
                    <div className="card bg-gradient-to-br from-orange-500 to-orange-600 text-white">
                        <div className="text-3xl font-bold">{rewards?.rewards?.length || 0}</div>
                        <div className="text-orange-100">Badges Earned</div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <Link to="/skills" className="card hover:scale-105 bg-gradient-to-br from-blue-50 to-purple-50">
                        <div className="text-4xl mb-3">🔍</div>
                        <h3 className="text-xl font-bold mb-2">Find Skills</h3>
                        <p className="text-gray-600">Discover new skills to learn</p>
                    </Link>
                    <Link to="/sessions" className="card hover:scale-105 bg-gradient-to-br from-green-50 to-blue-50">
                        <div className="text-4xl mb-3">📅</div>
                        <h3 className="text-xl font-bold mb-2">My Sessions</h3>
                        <p className="text-gray-600">View and manage sessions</p>
                    </Link>
                    <Link to="/chat" className="card hover:scale-105 bg-gradient-to-br from-purple-50 to-pink-50">
                        <div className="text-4xl mb-3">💬</div>
                        <h3 className="text-xl font-bold mb-2">Messages</h3>
                        <p className="text-gray-600">Chat with peers</p>
                    </Link>
                </div>

                {/* Upcoming Sessions */}
                <div className="card">
                    <h2 className="text-2xl font-bold mb-6 gradient-text">Upcoming Sessions</h2>
                    {upcomingSessions.length === 0 ? (
                        <div className="text-center py-8 text-gray-500">
                            <p className="text-lg mb-4">No upcoming sessions</p>
                            <Link to="/skills" className="btn-primary">
                                Book a Session
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {upcomingSessions.map(session => (
                                <div key={session.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="font-bold text-lg">{session.skillName}</h3>
                                            <p className="text-gray-600">
                                                with {session.teacherName}
                                            </p>
                                            <p className="text-sm text-gray-500 mt-1">
                                                {new Date(session.scheduledTime).toLocaleString()}
                                            </p>
                                        </div>
                                        <div className="flex gap-2">
                                            <span className={`badge ${session.status === 'CONFIRMED' ? 'badge-success' : 'badge-warning'}`}>
                                                {session.status}
                                            </span>
                                            <span className="badge badge-primary">{session.mode}</span>
                                        </div>
                                    </div>
                                    {session.meetingLink && (
                                        <a href={session.meetingLink} target="_blank" rel="noopener noreferrer" className="btn-secondary mt-3 inline-block text-sm">
                                            Join Meeting
                                        </a>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Recent Achievements */}
                {rewards?.rewards && rewards.rewards.length > 0 && (
                    <div className="card mt-8">
                        <h2 className="text-2xl font-bold mb-6 gradient-text">Recent Achievements 🏆</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {rewards.rewards.slice(0, 6).map((reward, idx) => (
                                <div key={idx} className="border border-gray-200 rounded-lg p-4 text-center">
                                    <div className="text-2xl mb-2">
                                        {reward.badgeName ? '🏅' : '⭐'}
                                    </div>
                                    <div className="font-semibold">{reward.badgeName || `${reward.points} Points`}</div>
                                    <div className="text-sm text-gray-600">{reward.achievement}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
