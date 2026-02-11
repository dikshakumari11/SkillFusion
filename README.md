# SkillFusion - Peer-to-Peer Skill Exchange Platform

![SkillFusion](https://img.shields.io/badge/Version-1.0.0-blue)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.0-green)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![.NET](https://img.shields.io/badge/.NET-8.0-purple)

A complete production-ready full-stack platform for peer-to-peer skill exchange, featuring smart matching, real-time communication, and gamification.

## 🎯 Features

- **Smart Matching Algorithm** - DSA-based (Priority Queue, BFS/DFS, Weighted Scoring)
- **Real-Time Chat** - WebSocket-powered instant messaging
- **Video Calling** - WebRTC peer-to-peer video sessions
- **Session Management** - Book, reschedule, and manage learning sessions
- **Gamification** - Points, badges, levels, and achievements
- **Feedback System** - Rate and review sessions
- **Analytics Dashboard** - Track progress and performance
- **Multi-Service Architecture** - Spring Boot, Node.js, .NET microservices

## 🏗️ Architecture

```
SkillFusion/
├── backend/ (Spring Boot + MySQL + JWT)
│   └── skillfusion-backend/
├── frontend/ (React + Tailwind + WebRTC)
├── microservices/
│   ├── chat-service/ (Node.js + Socket.io + MongoDB)
│   └── analytics-service/ (.NET + MySQL)
├── database/
│   └── mysql/schema.sql
└── docs/
    ├── API.md
    └── DEPLOYMENT.md
```

## 🚀 Quick Start

### Prerequisites

- Java 17+
- Node.js 18+
- .NET 8.0
- MySQL 8.0+
- MongoDB 6.0+
- Maven 3.6+

### 1. Clone Repository

```bash
cd c:\Users\ACER\OneDrive\Desktop\SkillFusion
```

### 2. Setup Databases

**MySQL:**
```bash
mysql -u root -p
CREATE DATABASE skillfusion;
USE skillfusion;
SOURCE backend/skillfusion-backend/src/main/resources/schema.sql;
```

**MongoDB:**
```bash
mongosh
use skillfusion_chat
```

### 3. Start Backend (Port 8080)

```bash
cd backend/skillfusion-backend
mvn spring-boot:run
```

### 4. Start Frontend (Port 3000)

```bash
cd frontend
npm install
npm run dev
```

### 5. Start Chat Service (Port 3001)

```bash
cd microservices/chat-service
npm install
npm start
```

### 6. Start Analytics Service (Port 5000)

```bash
cd microservices/analytics-service
dotnet run
```

### 7. Access Application

Open browser: **http://localhost:3000**

**Demo Login:**
- Email: `alice@example.com`
- Password: `password123`

## 📚 Tech Stack

### Backend
- **Java 17** - Core language
- **Spring Boot 3.2** - REST API framework
- **JDBC** - Database connectivity
- **MySQL** - Primary database
- **JWT** - Authentication
- **BCrypt** - Password encryption

### Frontend
- **React 18** - UI framework
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **Socket.io Client** - Real-time chat
- **Simple-Peer** - WebRTC

### Microservices
- **Node.js + Express** - Chat service
- **Socket.io** - WebSocket server
- **MongoDB** - Chat storage
- **. NET 8** - Analytics service
- **Swagger** - API documentation

## 🧮 Smart Matching Algorithm

The core matching engine uses advanced data structures:

- **Priority Queue** - Rank matches by score
- **Graph Traversal (BFS/DFS)** - Find related skills
- **Weighted Scoring**:
  - Skill Match: 40%
  - User Rating: 25%
  - Availability: 20%
  - Experience: 15%

**Time Complexity:** O(n log n) + O(V + E)

## 📡 API Endpoints

See [API.md](docs/API.md) for complete documentation.

### Core Endpoints

```
POST   /api/auth/signup          - Register
POST   /api/auth/login           - Login
GET    /api/users/{id}           - Get profile
POST   /api/matching/find        - Find matches
POST   /api/sessions             - Create session
POST   /api/feedback             - Submit feedback
GET    /api/rewards/user/{id}    - Get rewards
```

### Microservices

```
WS     localhost:3001            - Chat WebSocket
GET    /api/messages/{roomId}    - Get messages
GET    /api/analytics/user/{id}  - Get analytics
```

## 🎮 Gamification System

- **Points** - Earn for every action
- **Badges** - Special achievements
- **Levels** - Progress from 1 to 10+
- **Leaderboards** - Coming soon

**Level Thresholds:**
- Level 1: 0-99 points
- Level 2: 100-249 points
- Level 3: 250-499 points
- Level 4: 500-999 points
- Level 5+: 1000+ points

## 📱 Pages

1. **Home** - Landing page
2. **Login / Signup** - Authentication
3. **Dashboard** - Overview with stats
4. **Skills** - Smart matching search
5. **Sessions** - Manage bookings
6. **Chat** - Real-time messaging
7. **Video Call** - WebRTC calling
8. **Rewards** - Gamification stats
9. **Feedback** - Rate sessions
10. **Profile** - Edit profile

## 🔒 Security

- JWT token-based authentication
- BCrypt password hashing
- CORS configuration
- Input validation
- SQL injection prevention

## 📊 Database Schema

### MySQL Tables
- `users` - User profiles
- `skills` - Available skills  
- `sessions` - Learning sessions
- `feedback` - Ratings & reviews
- `rewards` - Gamification data

### MongoDB Collections
- `messages` - Chat history
- `notifications` - User alerts

## 🧪 Testing

```bash
# Backend tests
cd backend/skillfusion-backend
mvn test

# Frontend tests
cd frontend
npm test
```

## 📖 Documentation

- [API Documentation](docs/API.md)
- [Deployment Guide](docs/DEPLOYMENT.md)

## 🤝 Contributing

This is a student project for educational purposes.

## 📄 License

MIT License

## 👤 Author

Generated with SkillFusion Platform Generator

## 🙏 Acknowledgments

- Spring Boot Community
- React Team
- Socket.io Contributors
- .NET Foundation

---

**🌟 Happy Learning and Teaching! 🌟**
