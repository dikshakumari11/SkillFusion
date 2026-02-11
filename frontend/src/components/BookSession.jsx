import { useState } from 'react';
import { sessionService } from '../services/authService';
import { useAuth } from '../context/AuthContext';

const BookSession = ({ mentor, skill, onClose, onSuccess }) => {
    const { user } = useAuth();
    const [duration, setDuration] = useState(60);
    const [mode, setMode] = useState('VIDEO');
    const [preferredDate, setPreferredDate] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!preferredDate) {
            setError('Please select a preferred date');
            return;
        }

        try {
            setLoading(true);
            setError('');

            const sessionData = {
                teacherId: mentor.id,
                learnerId: user.userId,
                skillId: skill.id,
                scheduledTime: new Date(preferredDate).toISOString().slice(0, 19),
                mode: mode,
                status: 'PENDING',
                duration: duration
            };

            await sessionService.createSession(sessionData);

            if (onSuccess) {
                onSuccess();
            }
        } catch (err) {
            console.error('Error booking session:', err);
            setError(err.response?.data?.error || 'Failed to book session');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-8 max-w-lg w-full mx-4 max-h-[90vh] overflow-y-auto">
                <h2 className="text-2xl font-bold mb-2">Book a Session</h2>
                <p className="text-gray-600 mb-6">
                    Request a session with <strong>{mentor.name}</strong> for <strong>{skill.name}</strong>
                </p>

                {error && (
                    <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Mode Selection */}
                    <div>
                        <label className="block text-sm font-semibold mb-2">Session Mode</label>
                        <div className="flex gap-3">
                            {[
                                { value: 'VIDEO', label: '🎥 Video Call', desc: 'Online video session' },
                                { value: 'CHAT', label: '💬 Chat', desc: 'Text-based session' },
                                { value: 'IN_PERSON', label: '🤝 In Person', desc: 'Meet in person' }
                            ].map(option => (
                                <button
                                    key={option.value}
                                    type="button"
                                    onClick={() => setMode(option.value)}
                                    className={`flex-1 p-3 rounded-lg border-2 transition ${mode === option.value
                                            ? 'border-purple-500 bg-purple-50'
                                            : 'border-gray-200 hover:border-gray-300'
                                        }`}
                                >
                                    <div className="text-lg font-semibold">{option.label}</div>
                                    <div className="text-xs text-gray-500">{option.desc}</div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Duration Selection */}
                    <div>
                        <label className="block text-sm font-semibold mb-2">Duration</label>
                        <div className="flex gap-3">
                            {[30, 60, 90, 120].map(mins => (
                                <button
                                    key={mins}
                                    type="button"
                                    onClick={() => setDuration(mins)}
                                    className={`flex-1 py-2 px-4 rounded-lg border-2 font-semibold transition ${duration === mins
                                            ? 'border-purple-500 bg-purple-50 text-purple-700'
                                            : 'border-gray-200 hover:border-gray-300'
                                        }`}
                                >
                                    {mins} min
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Preferred Date */}
                    <div>
                        <label className="block text-sm font-semibold mb-2">
                            Preferred Date & Time
                        </label>
                        <input
                            type="datetime-local"
                            value={preferredDate}
                            onChange={(e) => setPreferredDate(e.target.value)}
                            min={new Date().toISOString().slice(0, 16)}
                            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
                            required
                        />
                        <p className="text-sm text-gray-500 mt-1">
                            This is your preferred time. The mentor will propose available slots.
                        </p>
                    </div>

                    {/* Optional Message */}
                    <div>
                        <label className="block text-sm font-semibold mb-2">
                            Message to Mentor (Optional)
                        </label>
                        <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Introduce yourself and describe what you'd like to learn..."
                            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
                            rows={3}
                        />
                    </div>

                    {/* Summary */}
                    <div className="bg-gray-50 rounded-lg p-4">
                        <h4 className="font-semibold mb-2">Session Summary</h4>
                        <div className="text-sm text-gray-600 space-y-1">
                            <p><strong>Skill:</strong> {skill.name}</p>
                            <p><strong>Mentor:</strong> {mentor.name}</p>
                            <p><strong>Duration:</strong> {duration} minutes</p>
                            <p><strong>Mode:</strong> {mode.replace('_', ' ')}</p>
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-3 pt-2">
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 btn-primary disabled:opacity-50"
                        >
                            {loading ? 'Sending Request...' : 'Send Session Request'}
                        </button>
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition"
                        >
                            Cancel
                        </button>
                    </div>
                </form>

                <p className="text-center text-sm text-gray-500 mt-4">
                    The mentor will receive your request and propose available time slots.
                </p>
            </div>
        </div>
    );
};

export default BookSession;
