import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { userService } from '../services/authService';
import { USER_ROLES } from '../utils/constants';

const Profile = () => {
    const { user } = useAuth();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        role: '',
        skillsOffered: '',
        skillsWanted: '',
        bio: '',
        availability: ''
    });
    const [loading, setLoading] = useState(false);
    const [editing, setEditing] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            if (user?.userId) {
                try {
                    const response = await userService.getProfile(user.userId);
                    const profile = response.data;
                    setFormData({
                        name: profile.name || '',
                        email: profile.email || '',
                        role: profile.role || '',
                        skillsOffered: profile.skillsOffered ? JSON.parse(profile.skillsOffered).join(', ') : '',
                        skillsWanted: profile.skillsWanted ? JSON.parse(profile.skillsWanted).join(', ') : '',
                        bio: profile.bio || '',
                        availability: profile.availability ? JSON.parse(profile.availability).join(', ') : ''
                    });
                } catch (error) {
                    console.error('Error fetching profile:', error);
                }
            }
        };
        fetchProfile();
    }, [user]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const updateData = {
                ...formData,
                skillsOffered: formData.skillsOffered ? JSON.stringify(formData.skillsOffered.split(',').map(s => s.trim())) : '[]',
                skillsWanted: formData.skillsWanted ? JSON.stringify(formData.skillsWanted.split(',').map(s => s.trim())) : '[]',
                availability: formData.availability ? JSON.stringify(formData.availability.split(',').map(s => s.trim())) : '[]'
            };

            await userService.updateProfile(user.userId, updateData);
            alert('Profile updated successfully!');
            setEditing(false);
        } catch (error) {
            console.error('Error updating profile:', error);
            alert('Failed to update profile');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="container mx-auto px-6 py-8">
                <div className="max-w-3xl mx-auto">
                    <div className="glass-card mb-8 flex justify-between items-center">
                        <h1 className="text-4xl font-bold gradient-text">My Profile</h1>
                        <button
                            onClick={() => setEditing(!editing)}
                            className="btn-secondary"
                        >
                            {editing ? 'Cancel' : 'Edit Profile'}
                        </button>
                    </div>

                    <div className="card">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Name</label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="input-field"
                                        disabled={!editing}
                                    />
                                </div>

                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Email</label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        className="input-field bg-gray-100"
                                        disabled
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-gray-700 font-semibold mb-2">Role</label>
                                <select
                                    value={formData.role}
                                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                    className="input-field"
                                    disabled={!editing}
                                >
                                    {USER_ROLES.map(role => (
                                        <option key={role} value={role}>{role}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-gray-700 font-semibold mb-2">
                                    Skills Offered (comma-separated)
                                </label>
                                <input
                                    type="text"
                                    value={formData.skillsOffered}
                                    onChange={(e) => setFormData({ ...formData, skillsOffered: e.target.value })}
                                    className="input-field"
                                    placeholder="e.g., Java, React, Python"
                                    disabled={!editing}
                                />
                            </div>

                            <div>
                                <label className="block text-gray-700 font-semibold mb-2">
                                    Skills Wanted (comma-separated)
                                </label>
                                <input
                                    type="text"
                                    value={formData.skillsWanted}
                                    onChange={(e) => setFormData({ ...formData, skillsWanted: e.target.value })}
                                    className="input-field"
                                    placeholder="e.g., Node.js, UI Design"
                                    disabled={!editing}
                                />
                            </div>

                            <div>
                                <label className="block text-gray-700 font-semibold mb-2">Bio</label>
                                <textarea
                                    value={formData.bio}
                                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                    className="input-field"
                                    rows={4}
                                    disabled={!editing}
                                />
                            </div>

                            <div>
                                <label className="block text-gray-700 font-semibold mb-2">
                                    Availability (comma-separated)
                                </label>
                                <input
                                    type="text"
                                    value={formData.availability}
                                    onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                                    className="input-field"
                                    placeholder="e.g., Morning, Evening"
                                    disabled={!editing}
                                />
                            </div>

                            {editing && (
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="btn-primary w-full"
                                >
                                    {loading ? 'Updating...' : 'Save Changes'}
                                </button>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
