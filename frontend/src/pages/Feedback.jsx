import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { feedbackService } from '../services/authService';

const Feedback = () => {
    const { sessionId } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await feedbackService.createFeedback({
                sessionId: parseInt(sessionId),
                userId: user.userId,
                targetUserId: 1, // Should be dynamic based on session
                rating,
                comment
            });
            alert('Feedback submitted successfully!');
            navigate('/sessions');
        } catch (error) {
            console.error('Error submitting feedback:', error);
            alert('Failed to submit feedback');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="container mx-auto px-6 py-8">
                <div className="max-w-2xl mx-auto">
                    <div className="card animate-fade-in">
                        <h2 className="text-3xl font-bold mb-6 gradient-text text-center">
                            Rate Your Session
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-gray-700 font-semibold mb-3 text-center">
                                    How would you rate this session?
                                </label>
                                <div className="flex justify-center gap-2">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            type="button"
                                            onClick={() => setRating(star)}
                                            className="text-5xl transition-transform hover:scale-110"
                                        >
                                            {star <= rating ? '⭐' : '☆'}
                                        </button>
                                    ))}
                                </div>
                                <p className="text-center mt-2 text-gray-600">
                                    {rating === 0 && 'Select your rating'}
                                    {rating === 1 && 'Poor'}
                                    {rating === 2 && 'Fair'}
                                    {rating === 3 && 'Good'}
                                    {rating === 4 && 'Very Good'}
                                    {rating === 5 && 'Excellent!'}
                                </p>
                            </div>

                            <div>
                                <label className="block text-gray-700 font-semibold mb-2">
                                    Share your experience (optional)
                                </label>
                                <textarea
                                    value={comment}
                                    onChange={(e) => setComment(e.target.value)}
                                    className="input-field"
                                    rows={5}
                                    placeholder="What did you like? What could be improved?"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading || rating === 0}
                                className="btn-primary w-full"
                            >
                                {loading ? 'Submitting...' : 'Submit Feedback'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Feedback;
