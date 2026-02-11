import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { sessionService } from '../services/authService';

const Sessions = () => {
    const { user } = useAuth();
    const [sessions, setSessions] = useState([]);
    const [pendingSessions, setPendingSessions] = useState([]);
    const [acceptedSessions, setAcceptedSessions] = useState([]);
    const [filter, setFilter] = useState('all');
    const [loading, setLoading] = useState(true);
    const [showAcceptModal, setShowAcceptModal] = useState(false);
    const [showDeclineModal, setShowDeclineModal] = useState(false);
    const [showSlotModal, setShowSlotModal] = useState(false);
    const [selectedSession, setSelectedSession] = useState(null);
    const [proposedSlots, setProposedSlots] = useState(['', '', '']);
    const [declineReason, setDeclineReason] = useState('');
    const [actionLoading, setActionLoading] = useState(false);

    useEffect(() => {
        fetchAllSessions();
    }, [user]);

    const fetchAllSessions = async () => {
        if (user?.userId) {
            try {
                setLoading(true);
                const [allSessions, pending, accepted] = await Promise.all([
                    sessionService.getUserSessions(user.userId),
                    sessionService.getMentorPendingSessions(user.userId),
                    sessionService.getLearnerAcceptedSessions(user.userId)
                ]);
                setSessions(allSessions.data);
                setPendingSessions(pending.data);
                setAcceptedSessions(accepted.data);
            } catch (error) {
                console.error('Error fetching sessions:', error);
            } finally {
                setLoading(false);
            }
        }
    };

    const filteredSessions = sessions.filter(session => {
        if (filter === 'all') return true;
        if (filter === 'upcoming') return new Date(session.scheduledTime) > new Date() && session.status === 'CONFIRMED';
        if (filter === 'pending') return session.status === 'PENDING';
        if (filter === 'accepted') return session.status === 'ACCEPTED';
        return session.status === filter.toUpperCase();
    });

    const handleAcceptClick = (session) => {
        setSelectedSession(session);
        setProposedSlots(['', '', '']);
        setShowAcceptModal(true);
    };

    const handleDeclineClick = (session) => {
        setSelectedSession(session);
        setDeclineReason('');
        setShowDeclineModal(true);
    };

    const handleSelectSlotClick = (session) => {
        setSelectedSession(session);
        setShowSlotModal(true);
    };

    const handleAcceptSession = async () => {
        if (!selectedSession) return;
        const validSlots = proposedSlots.filter(s => s.trim());
        if (validSlots.length === 0) {
            alert('Please propose at least one time slot');
            return;
        }

        try {
            setActionLoading(true);
            await sessionService.acceptSession(selectedSession.id, JSON.stringify(validSlots));
            setShowAcceptModal(false);
            await fetchAllSessions();
        } catch (error) {
            console.error('Error accepting session:', error);
            alert('Failed to accept session');
        } finally {
            setActionLoading(false);
        }
    };

    const handleDeclineSession = async () => {
        if (!selectedSession) return;

        try {
            setActionLoading(true);
            await sessionService.declineSession(selectedSession.id, declineReason);
            setShowDeclineModal(false);
            await fetchAllSessions();
        } catch (error) {
            console.error('Error declining session:', error);
            alert('Failed to decline session');
        } finally {
            setActionLoading(false);
        }
    };

    const handleConfirmSlot = async (slot, index) => {
        if (!selectedSession) return;

        try {
            setActionLoading(true);
            // Parse proposed time to get a scheduled time
            const scheduledTime = new Date();
            scheduledTime.setDate(scheduledTime.getDate() + index + 1);
            scheduledTime.setHours(10, 0, 0, 0);

            await sessionService.confirmTimeSlot(
                selectedSession.id,
                slot,
                scheduledTime.toISOString().slice(0, 19)
            );
            setShowSlotModal(false);
            await fetchAllSessions();
        } catch (error) {
            console.error('Error confirming slot:', error);
            alert('Failed to confirm time slot');
        } finally {
            setActionLoading(false);
        }
    };

    const cancelSession = async (sessionId) => {
        if (window.confirm('Are you sure you want to cancel this session?')) {
            try {
                await sessionService.cancel(sessionId);
                await fetchAllSessions();
            } catch (error) {
                console.error('Error canceling session:', error);
            }
        }
    };

    const getStatusBadgeClass = (status) => {
        switch (status) {
            case 'CONFIRMED': return 'bg-green-100 text-green-800';
            case 'COMPLETED': return 'bg-blue-100 text-blue-800';
            case 'CANCELLED': return 'bg-red-100 text-red-800';
            case 'DECLINED': return 'bg-red-100 text-red-800';
            case 'ACCEPTED': return 'bg-purple-100 text-purple-800';
            case 'PENDING': return 'bg-yellow-100 text-yellow-800';
            default: return 'bg-gray-100 text-gray-800';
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

                {/* Pending Requests for Mentors */}
                {pendingSessions.length > 0 && (
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                            <span className="text-yellow-500">⏳</span> Pending Requests
                            <span className="badge badge-warning">{pendingSessions.length}</span>
                        </h2>
                        <div className="grid grid-cols-1 gap-4">
                            {pendingSessions.map(session => (
                                <div key={session.id} className="card border-l-4 border-yellow-500 bg-yellow-50">
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <h3 className="text-xl font-bold">{session.skillName}</h3>
                                            <p className="text-gray-600">
                                                <strong>From:</strong> {session.learnerName}
                                            </p>
                                            <p className="text-gray-600">
                                                <strong>Duration:</strong> {session.duration} minutes | <strong>Mode:</strong> {session.mode}
                                            </p>
                                        </div>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleAcceptClick(session)}
                                                className="px-4 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition"
                                            >
                                                ✓ Accept
                                            </button>
                                            <button
                                                onClick={() => handleDeclineClick(session)}
                                                className="px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition"
                                            >
                                                ✗ Decline
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Sessions Awaiting Time Selection */}
                {acceptedSessions.length > 0 && (
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                            <span className="text-purple-500">📅</span> Select Time Slot
                            <span className="badge bg-purple-100 text-purple-800">{acceptedSessions.length}</span>
                        </h2>
                        <div className="grid grid-cols-1 gap-4">
                            {acceptedSessions.map(session => (
                                <div key={session.id} className="card border-l-4 border-purple-500 bg-purple-50">
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <h3 className="text-xl font-bold">{session.skillName}</h3>
                                            <p className="text-gray-600">
                                                <strong>Mentor:</strong> {session.teacherName}
                                            </p>
                                            <p className="text-sm text-purple-600 mt-2">
                                                Mentor has accepted! Please select a time slot.
                                            </p>
                                        </div>
                                        <button
                                            onClick={() => handleSelectSlotClick(session)}
                                            className="px-4 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition"
                                        >
                                            Select Time
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Filter Tabs */}
                <div className="flex gap-4 mb-6 overflow-x-auto">
                    {['all', 'upcoming', 'pending', 'accepted', 'confirmed', 'completed', 'cancelled'].map(f => (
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
                                            {session.timeSlot && (
                                                <p>
                                                    <span className="font-semibold">Time Slot:</span> {session.timeSlot}
                                                </p>
                                            )}
                                            <p>
                                                <span className="font-semibold">Scheduled:</span>{' '}
                                                {new Date(session.scheduledTime).toLocaleString()}
                                            </p>
                                            <p>
                                                <span className="font-semibold">Duration:</span> {session.duration} minutes
                                            </p>
                                            <p>
                                                <span className="font-semibold">Mode:</span> {session.mode}
                                            </p>
                                            {session.declineReason && (
                                                <p className="text-red-600">
                                                    <span className="font-semibold">Decline Reason:</span> {session.declineReason}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusBadgeClass(session.status)}`}>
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
                                            🎥 Join Video Call
                                        </a>
                                    )}
                                    {session.status === 'COMPLETED' && (
                                        <a href={`/feedback/${session.id}`} className="btn-secondary">
                                            Give Feedback
                                        </a>
                                    )}
                                    {!['CANCELLED', 'COMPLETED', 'DECLINED'].includes(session.status) && (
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

            {/* Accept Modal */}
            {showAcceptModal && selectedSession && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4">
                        <h3 className="text-2xl font-bold mb-4">Accept Session Request</h3>
                        <p className="text-gray-600 mb-4">
                            Propose time slots for <strong>{selectedSession.learnerName}</strong> to choose from:
                        </p>
                        <div className="space-y-3 mb-6">
                            {proposedSlots.map((slot, index) => (
                                <input
                                    key={index}
                                    type="text"
                                    placeholder={`Time Slot ${index + 1} (e.g., "Mon 10:00 AM - 11:00 AM")`}
                                    value={slot}
                                    onChange={(e) => {
                                        const newSlots = [...proposedSlots];
                                        newSlots[index] = e.target.value;
                                        setProposedSlots(newSlots);
                                    }}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
                                />
                            ))}
                        </div>
                        <div className="flex gap-3">
                            <button
                                onClick={handleAcceptSession}
                                disabled={actionLoading}
                                className="flex-1 btn-primary disabled:opacity-50"
                            >
                                {actionLoading ? 'Accepting...' : 'Accept & Send Slots'}
                            </button>
                            <button
                                onClick={() => setShowAcceptModal(false)}
                                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Decline Modal */}
            {showDeclineModal && selectedSession && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4">
                        <h3 className="text-2xl font-bold mb-4">Decline Session Request</h3>
                        <p className="text-gray-600 mb-4">
                            Please provide a reason for declining (optional):
                        </p>
                        <textarea
                            value={declineReason}
                            onChange={(e) => setDeclineReason(e.target.value)}
                            placeholder="Reason for declining..."
                            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none mb-6"
                            rows={3}
                        />
                        <div className="flex gap-3">
                            <button
                                onClick={handleDeclineSession}
                                disabled={actionLoading}
                                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition disabled:opacity-50"
                            >
                                {actionLoading ? 'Declining...' : 'Decline Request'}
                            </button>
                            <button
                                onClick={() => setShowDeclineModal(false)}
                                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Time Slot Selection Modal */}
            {showSlotModal && selectedSession && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4">
                        <h3 className="text-2xl font-bold mb-4">Select a Time Slot</h3>
                        <p className="text-gray-600 mb-4">
                            Choose your preferred time for the session with <strong>{selectedSession.teacherName}</strong>:
                        </p>
                        <div className="space-y-3 mb-6">
                            {selectedSession.proposedSlots && JSON.parse(selectedSession.proposedSlots).map((slot, index) => (
                                <button
                                    key={index}
                                    onClick={() => handleConfirmSlot(slot, index)}
                                    disabled={actionLoading}
                                    className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg text-left hover:border-purple-500 hover:bg-purple-50 transition disabled:opacity-50"
                                >
                                    <span className="font-semibold">Option {index + 1}:</span> {slot}
                                </button>
                            ))}
                        </div>
                        <button
                            onClick={() => setShowSlotModal(false)}
                            className="w-full px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Sessions;
