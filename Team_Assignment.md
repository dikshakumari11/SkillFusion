# SkillFusion - Team Assignment & Responsibilities

> **Team Size**: 4 Members  
> **Project**: SkillFusion - Peer-to-Peer Skill Exchange Platform

---

## 👥 Team Member Roles

| Member | Role | Primary Focus |
|--------|------|---------------|
| **Member 1** | Frontend Developer | React UI, Pages, Components |
| **Member 2** | Backend Developer | Spring Boot, REST APIs, Database |
| **Member 3** | Microservices & Real-time | Chat Service, Analytics, WebSocket |
| **Member 4** | Integration & Security | Authentication, Matching Algorithm, Testing |

---

## 👨‍💻 MEMBER 1: Frontend Developer

### Technologies to Learn & Explain
| Technology | Purpose |
|------------|---------|
| React 18 | Component-based UI framework |
| Vite | Fast build tool and dev server |
| Tailwind CSS | Utility-first CSS styling |
| React Router | Client-side navigation |
| Axios | HTTP client for API calls |
| React Context | State management |

### Files/Modules Owned
```
frontend/
├── src/
│   ├── App.jsx                    ← Main routing
│   ├── main.jsx                   ← Entry point
│   ├── index.css                  ← Global styles
│   ├── pages/
│   │   ├── Home.jsx               ← Landing page
│   │   ├── Login.jsx              ← Login form
│   │   ├── Signup.jsx             ← Registration form
│   │   ├── Dashboard.jsx          ← User dashboard
│   │   ├── Profile.jsx            ← User profile
│   │   ├── Skills.jsx             ← Skill matching page
│   │   ├── Sessions.jsx           ← Session management
│   │   └── Rewards.jsx            ← Gamification page
│   └── components/
│       ├── Navbar.jsx
│       ├── BookSession.jsx
│       ├── SkillCard.jsx
│       └── CategoryCard.jsx
├── vite.config.js
├── tailwind.config.js
└── package.json
```

### Interview Questions to Prepare
1. What is React and why did you use it?
2. Explain the React component lifecycle
3. How does React Router work?
4. What is Tailwind CSS and its benefits?
5. Explain how Axios interceptors work in your project

### Key Points to Explain
- Component-based architecture
- Virtual DOM and its performance benefits
- State management using Context API
- Responsive design with Tailwind
- Form validation and error handling

---

## 👨‍💻 MEMBER 2: Backend Developer

### Technologies to Learn & Explain
| Technology | Purpose |
|------------|---------|
| Java 17 | Backend programming language |
| Spring Boot 3.2 | REST API framework |
| Spring JDBC | Database connectivity |
| MySQL | Relational database |
| Lombok | Boilerplate code reduction |
| Maven | Build and dependency management |

### Files/Modules Owned
```
backend/skillfusion-backend/
├── src/main/java/com/skillfusion/
│   ├── SkillFusionApplication.java     ← Entry point
│   ├── controller/
│   │   ├── UserController.java         ← User APIs
│   │   ├── SessionController.java      ← Session APIs
│   │   ├── FeedbackController.java     ← Feedback APIs
│   │   └── RewardsController.java      ← Rewards APIs
│   ├── service/
│   │   ├── UserService.java
│   │   ├── SessionService.java
│   │   ├── FeedbackService.java
│   │   └── RewardsService.java
│   ├── repository/
│   │   ├── UserRepository.java
│   │   ├── SessionRepository.java
│   │   ├── SkillRepository.java
│   │   └── FeedbackRepository.java
│   ├── model/
│   │   ├── User.java
│   │   ├── Session.java
│   │   ├── Skill.java
│   │   └── Feedback.java
│   └── dto/
│       └── SessionDto.java
├── src/main/resources/
│   ├── schema.sql                      ← Database schema
│   └── application.properties          ← Configuration
└── pom.xml                             ← Dependencies
```

### Database Tables Owned
- `users` - User profiles
- `skills` - Available skills
- `sessions` - Learning sessions
- `feedback` - Ratings & reviews
- `rewards` - Gamification data

### Interview Questions to Prepare
1. What is Spring Boot and its advantages?
2. Explain the layered architecture (Controller → Service → Repository)
3. How does Spring JDBC work vs JPA/Hibernate?
4. Explain your database schema and relationships
5. What is the REST architecture?

### Key Points to Explain
- MVC architecture pattern
- Dependency injection with @Autowired
- CRUD operations with JdbcTemplate
- Foreign key relationships in database
- API endpoint design (GET, POST, PUT, DELETE)

---

## 👨‍💻 MEMBER 3: Microservices & Real-time Developer

### Technologies to Learn & Explain
| Technology | Purpose |
|------------|---------|
| Node.js | JavaScript runtime for chat service |
| Express.js | REST API framework for Node |
| Socket.io | Real-time WebSocket communication |
| MongoDB | NoSQL database for chat messages |
| .NET 8 | Analytics microservice |
| Mongoose | MongoDB ODM |

### Files/Modules Owned
```
microservices/
├── chat-service/                       ← Node.js Chat Service
│   ├── src/
│   │   ├── index.js                    ← Main server + Socket.io
│   │   ├── config/
│   │   │   └── db.js                   ← MongoDB connection
│   │   └── models/
│   │       ├── Message.js              ← Message schema
│   │       └── Notification.js         ← Notification schema
│   ├── package.json
│   └── .env
│
└── analytics-service/                  ← .NET Analytics Service
    ├── Program.cs                      ← Entry point
    ├── Controllers/
    │   └── AnalyticsController.cs
    ├── Services/
    │   └── AnalyticsService.cs
    ├── Models/
    │   └── UserAnalytics.cs
    └── appsettings.json

frontend/src/
├── pages/
│   └── Chat.jsx                        ← Chat page UI
└── services/
    ├── socketService.js                ← Socket.io client
    └── webrtcService.js                ← WebRTC for video
```

### Interview Questions to Prepare
1. What is microservices architecture and why use it?
2. How does Socket.io enable real-time communication?
3. Difference between SQL (MySQL) and NoSQL (MongoDB)?
4. How does WebSocket differ from HTTP?
5. What are the benefits of using Node.js for chat?

### Key Points to Explain
- Event-driven architecture in Node.js
- WebSocket connection lifecycle
- MongoDB document structure
- Microservices communication patterns
- Service isolation and independent scaling

---

## 👨‍💻 MEMBER 4: Integration & Security Developer

### Technologies to Learn & Explain
| Technology | Purpose |
|------------|---------|
| Spring Security | Authentication & authorization |
| JWT (JSON Web Token) | Token-based authentication |
| BCrypt | Password hashing |
| CORS | Cross-origin resource sharing |
| DSA (Algorithm) | Smart matching engine |
| Spring Mail | Email for password reset |

### Files/Modules Owned
```
backend/skillfusion-backend/src/main/java/com/skillfusion/
├── controller/
│   └── AuthController.java             ← Login, Signup, Password Reset
├── service/
│   ├── AuthService.java                ← Authentication logic
│   ├── EmailService.java               ← Email sending
│   └── MatchingService.java            ← Matching orchestration
├── algorithm/
│   ├── MatchingEngine.java             ← Priority Queue + Scoring
│   ├── SkillGraph.java                 ← BFS/DFS for related skills
│   └── UserMatch.java                  ← Match result model
├── config/
│   └── SecurityConfig.java             ← Security configuration
├── util/
│   └── JwtUtil.java                    ← JWT token generation
├── repository/
│   └── PasswordResetRepository.java
└── model/
    └── PasswordResetToken.java

frontend/src/
├── pages/
│   ├── ForgotPassword.jsx
│   └── ResetPassword.jsx
├── context/
│   └── AuthContext.jsx                 ← Global auth state
└── services/
    ├── api.js                          ← Axios with token interceptor
    └── authService.js                  ← Auth API calls
```

### Interview Questions to Prepare
1. How does JWT authentication work?
2. Explain BCrypt password hashing
3. Describe your matching algorithm with time complexity
4. What is CORS and why is it needed?
5. How do you handle password reset securely?

### Key Points to Explain
- Stateless authentication with JWT
- Priority Queue for ranking matches
- Weighted scoring algorithm (Skill: 40%, Rating: 25%, Availability: 20%, Experience: 15%)
- BFS/DFS for skill graph traversal
- Token expiration and refresh handling

---

## 📊 Team Summary Table

| Aspect | Member 1 | Member 2 | Member 3 | Member 4 |
|--------|----------|----------|----------|----------|
| **Role** | Frontend | Backend | Microservices | Security |
| **Language** | JavaScript | Java | JS + C# | Java |
| **Framework** | React | Spring Boot | Node.js + .NET | Spring Security |
| **Database** | - | MySQL | MongoDB | MySQL |
| **Key Feature** | UI/UX | REST APIs | Real-time Chat | Auth + Algorithm |
| **Pages** | 10 pages | - | Chat page | Auth pages |
| **APIs** | - | 15+ endpoints | Chat + Analytics | 5 auth endpoints |

---

## 🎤 Viva Presentation Order

### Suggested Flow (15-20 minutes total)
1. **Member 1** (3-4 min): Project intro + Frontend demo
2. **Member 2** (4-5 min): Backend architecture + Database
3. **Member 3** (3-4 min): Microservices + Chat demo
4. **Member 4** (4-5 min): Security + Algorithm explanation

### Demo Sequence
1. Show landing page → Login → Dashboard
2. Demonstrate skill matching
3. Book a session → Show session flow
4. Open chat and send messages
5. Show gamification/rewards
6. Explain code architecture

---

## 📝 Individual Preparation Checklist

### All Members Should Know:
- [ ] Project name and purpose
- [ ] Why this tech stack was chosen
- [ ] Overall architecture diagram
- [ ] How to run the project locally
- [ ] 5 key features of the project

### Member-Specific Preparation:
- [ ] Deep knowledge of assigned technologies
- [ ] Ability to explain code in assigned files
- [ ] 5 interview questions with answers
- [ ] Know how your part connects to others
- [ ] Demo your specific feature

---

> **Tip**: Practice explaining your part in under 5 minutes. Judges appreciate concise, confident explanations!
