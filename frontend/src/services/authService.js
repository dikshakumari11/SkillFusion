import api from './api';

export const authService = {
    signup: async (userData) => {
        const response = await api.post('/auth/signup', userData);
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data));
        }
        return response.data;
    },

    login: async (credentials) => {
        const response = await api.post('/auth/login', credentials);
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data));
        }
        return response.data;
    },

    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    },

    getCurrentUser: () => {
        const userStr = localStorage.getItem('user');
        try {
            return userStr ? JSON.parse(userStr) : null;
        } catch (e) {
            localStorage.removeItem('user');
            return null;
        }
    }
};

export const userService = {
    getProfile: (userId) => api.get(`/users/${userId}`),
    updateProfile: (userId, data) => api.put(`/users/${userId}`, data),
    getAllUsers: () => api.get('/users')
};

export const matchingService = {
    findMatches: (matchRequest) => api.post('/matching/find', matchRequest)
};

export const sessionService = {
    createSession: (sessionData) => api.post('/sessions', sessionData),
    getUserSessions: (userId) => api.get(`/sessions/user/${userId}`),
    getUpcomingSessions: (userId) => api.get(`/sessions/user/${userId}/upcoming`),
    getMentorPendingSessions: (mentorId) => api.get(`/sessions/mentor/${mentorId}/pending`),
    getLearnerAcceptedSessions: (learnerId) => api.get(`/sessions/learner/${learnerId}/accepted`),
    acceptSession: (sessionId, proposedSlots) => api.post(`/sessions/${sessionId}/accept`, { proposedSlots }),
    declineSession: (sessionId, reason) => api.post(`/sessions/${sessionId}/decline`, { reason }),
    confirmTimeSlot: (sessionId, timeSlot, scheduledTime) => api.post(`/sessions/${sessionId}/confirm-slot`, { timeSlot, scheduledTime }),
    updateStatus: (sessionId, status) => api.put(`/sessions/${sessionId}/status`, { status }),
    reschedule: (sessionId, scheduledTime) => api.put(`/sessions/${sessionId}/reschedule`, { scheduledTime }),
    cancel: (sessionId) => api.delete(`/sessions/${sessionId}`)
};

export const feedbackService = {
    createFeedback: (feedbackData) => api.post('/feedback', feedbackData),
    getUserFeedback: (userId) => api.get(`/feedback/user/${userId}`),
    getUserRating: (userId) => api.get(`/feedback/user/${userId}/rating`)
};

export const rewardsService = {
    getUserRewards: (userId) => api.get(`/rewards/user/${userId}`),
    getUserSummary: (userId) => api.get(`/rewards/user/${userId}/summary`)
};
