# SkillFusion Platform - Complete API Documentation

## Authentication Endpoints

### POST `/api/auth/signup`
Register a new user.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "BOTH",
  "skillsOffered": "[\"Java\",\"React\"]",
  "skillsWanted": "[\"Python\"]",
  "bio": "Software developer",
  "availability": "[\"Morning\",\"Evening\"]"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "type": "Bearer",
  "userId": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "role": "BOTH"
}
```

### POST `/api/auth/login`
Login existing user.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** Same as signup

---

## User Profile Endpoints

### GET `/api/users/{id}`
Get user profile by ID.

**Response:**
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "role": "BOTH",
  "skillsOffered": "[\"Java\",\"React\"]",
  "skillsWanted": "[\"Python\"]",
  "rating": 4.5,
  "bio": "Software developer",
  "availability": "[\"Morning\",\"Evening\"]",
  "totalSessions": 15
}
```

### PUT `/api/users/{id}`
Update user profile.

### GET `/api/users`
Get all users (for admin).

---

## Smart Matching Endpoint

### POST `/api/matching/find`
Find matches using DSA-based algorithm.

**Request Body:**
```json
{
  "userId": 1,
  "skill": "React",
  "proficiency": "Intermediate",
  "timing": "Morning",
  "maxResults": 10
}
```

**Response:**
```json
[
  {
    "userId": 2,
    "userName": "Alice Johnson",
    "matchScore": 95.5,
    "skillName": "React",
    "proficiency": "Advanced",
    "rating": 4.8,
    "availability": "[\"Morning\",\"Afternoon\"]",
    "totalSessions": 25
  }
]
```

**Algorithm Details:**
- Uses **Priority Queue** for ranking
- **BFS/DFS** for skill graph traversal
- Weighted scoring: Skill (40%), Rating (25%), Availability (20%), Experience (15%)

---

## Session Management

### POST `/api/sessions`
Create a new session.

**Request Body:**
```json
{
  "teacherId": 1,
  "learnerId": 2,
  "skillId": 3,
  "scheduledTime": "2024-12-10T10:00:00",
  "mode": "VIDEO",
  "status": "PENDING",
  "duration": 60
}
```

### GET `/api/sessions/user/{userId}`
Get all sessions for a user.

### GET `/api/sessions/user/{userId}/upcoming`
Get upcoming sessions.

### PUT `/api/sessions/{id}/status`
Update session status.

**Request Body:**
```json
{
  "status": "COMPLETED"
}
```

### PUT `/api/sessions/{id}/reschedule`
Reschedule a session.

### DELETE `/api/sessions/{id}`
Cancel a session.

---

## Feedback Endpoints

### POST `/api/feedback`
Submit feedback for a session.

**Request Body:**
```json
{
  "sessionId": 1,
  "userId": 2,
  "targetUserId": 1,
  "rating": 5,
  "comment": "Excellent teacher!"
}
```

### GET `/api/feedback/user/{userId}`
Get all feedback for a user.

### GET `/api/feedback/user/{userId}/rating`
Get average rating for a user.

---

## Rewards & Gamification

### GET `/api/rewards/user/{userId}`
Get all rewards for a user.

### GET `/api/rewards/user/{userId}/summary`
Get rewards summary including level and total points.

**Response:**
```json
{
  "totalPoints": 450,
  "level": 3,
  "rewards": [
    {
      "id": 1,
      "points": 50,
      "badgeName": "First Session",
      "level": 1,
      "achievement": "Completed first session",
      "earnedAt": "2024-12-01T10:00:00"
    }
  ]
}
```

---

## Chat Microservice (Port 3001)

### WebSocket Events

**Connect:**
```javascript
const socket = io('http://localhost:3001', { query: { userId: 1 } });
```

**Join Room:**
```javascript
socket.emit('join-room', 'room123');
```

**Send Message:**
```javascript
socket.emit('send-message', {
  roomId: 'room123',
  message: {
    senderId: 1,
    senderName: 'John',
    text: 'Hello!'
  }
});
```

**Receive Message:**
```javascript
socket.on('new-message', (message) => {
  console.log(message);
});
```

### REST Endpoints

#### GET `/api/messages/{roomId}`
Get message history for a room.

#### GET `/api/notifications/{userId}`
Get user notifications.

#### PUT `/api/notifications/{id}/read`
Mark notification as read.

---

## Analytics Microservice (Port 5000)

### GET `/api/analytics/user/{userId}`
Get comprehensive user analytics.

**Response:**
```json
{
  "userId": 1,
  "name": "John Doe",
  "totalSessions": 20,
  "completedSessions": 18,
  "averageRating": 4.5,
  "totalPoints": 450,
  "level": 3,
  "completionRate": 90.0,
  "topSkills": ["Java", "React"]
}
```

### GET `/api/analytics/learning-score/{userId}`
Get learning score calculation.

**Response:**
```json
{
  "userId": 1,
  "overallScore": 85.5,
  "learningRate": 60.0,
  "teachingRate": 40.0,
  "engagementScore": 90.0,
  "performanceTier": "Elite"
}
```

---

## Error Responses

All endpoints return standard error format:
```json
{
  "error": "Error message description"
}
```

Common HTTP status codes:
- `200` - Success
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

---

## Authentication

Include JWT token in requests:
```
Authorization: Bearer {token}
```

Token is returned from `/api/auth/login` and `/api/auth/signup`.

---

## Service URLs

- **Backend**: http://localhost:8080
- **Frontend**: http://localhost:3000
- **Chat Service**: http://localhost:3001
- **Analytics Service**: http://localhost:5000
