import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import CategoryCard from '../components/CategoryCard';
import EmptyState from '../components/EmptyState';
import { matchingService } from '../services/authService';
import { DIFFICULTY_LEVELS, TIME_SLOTS } from '../utils/constants';

const Skills = () => {
    const { user } = useAuth();
    const [skill, setSkill] = useState('');
    const [proficiency, setProficiency] = useState('');
    const [timing, setTiming] = useState('');
    const [matches, setMatches] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!user) return;

        setLoading(true);
        setSearched(true);

        try {
            const response = await matchingService.findMatches({
                userId: user.userId,
                skill,
                proficiency,
                timing,
                maxResults: 10
            });
            setMatches(response.data);
        } catch (error) {
            console.error('Error finding matches:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="container mx-auto px-6 py-8">
                <div className="max-w-4xl mx-auto">
                    {/* Search Form */}
                    <div className="card mb-8 animate-fade-in">
                        <h2 className="text-3xl font-bold mb-6 gradient-text">Find Your Perfect Match</h2>
                        <form onSubmit={handleSearch} className="space-y-4">
                            <div>
                                <label className="block text-gray-700 font-semibold mb-2">
                                    What skill do you want to learn?
                                </label>
                                <input
                                    type="text"
                                    value={skill}
                                    onChange={(e) => setSkill(e.target.value)}
                                    className="input-field"
                                    placeholder="e.g., React, Python, UI Design"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">
                                        Proficiency Level
                                    </label>
                                    <select
                                        value={proficiency}
                                        onChange={(e) => setProficiency(e.target.value)}
                                        className="input-field"
                                    >
                                        <option value="">Any Level</option>
                                        {DIFFICULTY_LEVELS.map(level => (
                                            <option key={level} value={level}>{level}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">
                                        Preferred Timing
                                    </label>
                                    <select
                                        value={timing}
                                        onChange={(e) => setTiming(e.target.value)}
                                        className="input-field"
                                    >
                                        <option value="">Any Time</option>
                                        {TIME_SLOTS.map(slot => (
                                            <option key={slot} value={slot}>{slot}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <button type="submit" disabled={loading} className="btn-primary w-full">
                                {loading ? 'Searching...' : '🔍 Find Matches'}
                            </button>
                        </form>
                    </div>

                    {/* Popular Skills Categories - Show before search */}
                    {!searched && (
                        <div className="mb-8 animate-fade-in">
                            <h3 className="text-2xl font-bold mb-6 gradient-text text-center">Browse Popular Categories</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <CategoryCard icon="💻" name="Programming" skillCount={120} color="purple" />
                                <CategoryCard icon="🎨" name="Design" skillCount={85} color="pink" />
                                <CategoryCard icon="📊" name="Business" skillCount={95} color="blue" />
                                <CategoryCard icon="📸" name="Photography" skillCount={60} color="orange" />
                                <CategoryCard icon="🎵" name="Music" skillCount={45} color="indigo" />
                                <CategoryCard icon="💪" name="Fitness" skillCount={70} color="green" />
                            </div>
                        </div>
                    )}

                    {/* Results */}
                    {searched && (
                        <div className="card">
                            <h3 className="text-2xl font-bold mb-6 gradient-text">
                                {matches.length > 0 ? `Found ${matches.length} Matches` : 'No Matches Found'}
                            </h3>

                            {matches.length === 0 ? (
                                <EmptyState
                                    icon="🔍"
                                    title="No Matches Found"
                                    description="Try adjusting your search criteria or browse our popular categories to find the perfect mentor for you."
                                />
                            ) : (
                                <div className="space-y-4">
                                    {matches.map((match, idx) => (
                                        <div key={idx} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition">
                                            <div className="flex justify-between items-start mb-4">
                                                <div>
                                                    <h4 className="text-xl font-bold">{match.userName}</h4>
                                                    <div className="flex items-center gap-2 mt-2">
                                                        <span className="badge badge-primary">
                                                            Match Score: {match.matchScore.toFixed(1)}%
                                                        </span>
                                                        <span className="text-yellow-500 font-semibold">
                                                            ⭐ {match.rating?.toFixed(1) || 'New'}
                                                        </span>
                                                        <span className="text-gray-600 text-sm">
                                                            {match.totalSessions || 0} sessions
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                                <div>
                                                    <span className="text-gray-600 font-semibold">Skill:</span>
                                                    <span className="ml-2">{match.skillName}</span>
                                                </div>
                                                <div>
                                                    <span className="text-gray-600 font-semibold">Level:</span>
                                                    <span className="ml-2">{match.proficiency || 'Any'}</span>
                                                </div>
                                            </div>

                                            {match.availability && (
                                                <div className="mb-4">
                                                    <span className="text-gray-600 font-semibold">Available:</span>
                                                    <span className="ml-2">{match.availability}</span>
                                                </div>
                                            )}

                                            <button className="btn-primary">
                                                Book Session
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Skills;
