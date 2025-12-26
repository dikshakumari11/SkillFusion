import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { sessionService } from '../services/authService';

const Sessions = () => {
    const { user } = useAuth();
    const [sessions, setSessions] = useState([]);
    const [filter, setFilter] = useState('all');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSessions = async () => {
            if (user?.userId) {
                try {
                    const response = await sessionService.getUserSessions(user.userId);
                    setSessions(response.data);
                } catch (error) {
                    console.error('Error fetching sessions:', error);
                } finally {
                    setLoading(false);
                }
            }
        };
        fetchSessions();
    }, [user]);

    const filteredSessions = sessions.filter(session => {
        if (filter === 'all') return true;
        if (filter === 'upcoming') return new Date(session.scheduledTime) > new Date();
        return session.status === filter.toUpperCase();
    });

    const cancelSession = async (sessionId) => {
        if (window.confirm('Are you sure you want to cancel this session?')) {
            try {
                await sessionService.cancel(sessionId);
                setSessions(sessions.filter(s => s.id !== sessionId));
            } catch (error) {
                console.error('Error canceling session:', error);
            }
        }
    };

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
                <div className="glass-card mb-8">
                    <h1 className="text-4xl font-bold gradient-text">My Sessions</h1>
                </div>

                {/* Filter Tabs */}
                <div className="flex gap-4 mb-6 overflow-x-auto">
                    {['all', 'upcoming', 'confirmed', 'completed', 'cancelled'].map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-6 py-2 rounded-lg font-semibold capitalize whitespace-nowrap transition ${filter === f
                                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                                    : 'bg-white text-gray-700 hover:bg-gray-100'
                                }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                {/* Sessions List */}
                {filteredSessions.length === 0 ? (
                    <div className="card text-center py-12">
                        <div className="text-6xl mb-4">📅</div>
                        <h3 className="text-xl font-bold mb-2">No sessions found</h3>
                        <p className="text-gray-600 mb-6">Start learning by booking your first session!</p>
                        <a href="/skills" className="btn-primary">
                            Find Skills
                        </a>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6">
                        {filteredSessions.map(session => (
                            <div key={session.id} className="card hover:scale-102 transition">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex-1">
                                        <h3 className="text-2xl font-bold mb-2">{session.skillName}</h3>
                                        <div className="space-y-1 text-gray-600">
                                            <p>
                                                <span className="font-semibold">Teacher:</span> {session.teacherName}
                                            </p>
                                            <p>
                                                <span className="font-semibold">Learner:</span> {session.learnerName}
                                            </p>
                                            <p>
                                                <span className="font-semibold">Time:</span>{' '}
                                                {new Date(session.scheduledTime).toLocaleString()}
                                            </p>
                                            <p>
                                                <span className="font-semibold">Duration:</span> {session.duration} minutes
                                            </p>
                                            <p>
                                                <span className="font-semibold">Mode:</span> {session.mode}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <span className={`badge ${session.status === 'CONFIRMED' ? 'badge-success' :
                                                session.status === 'COMPLETED' ? 'badge-primary' :
                                                    session.status === 'CANCELLED' ? 'bg-red-100 text-red-800' :
                                                        'badge-warning'
                                            }`}>
                                            {session.status}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex gap-3 pt-4 border-t border-gray-200">
                                    {session.status === 'CONFIRMED' && session.meetingLink && (
                                        <a
                                            href={session.meetingLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn-primary"
                                        >
                                            Join Meeting
                                        </a>
                                    )}
                                    {session.status === 'COMPLETED' && (
                                        <a href={`/feedback/${session.id}`} className="btn-secondary">
                                            Give Feedback
                                        </a>
                                    )}
                                    {session.status !== 'CANCELLED' && session.status !== 'COMPLETED' && (
                                        <button
                                            onClick={() => cancelSession(session.id)}
                                            className="px-4 py-2 bg-red-100 text-red-700 rounded-lg font-semibold hover:bg-red-200 transition"
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Sessions;
