# SkillFusion Deployment Guide

## Prerequisites

Before deploying SkillFusion, ensure you have the following installed:

- **Java 17+** (for Spring Boot backend)
- **Maven 3.6+** (for building Spring Boot)
- **Node.js 18+** & **npm** (for React frontend and Chat service)
- **. NET 8.0** (for Analytics service)
- **MySQL 8.0+** (for main database)
- **MongoDB 6.0+** (for chat messages)

---

## Database Setup

### MySQL Setup

1. **Install MySQL** and start the service

2. **Create Database:**
```bash
mysql -u root -p
CREATE DATABASE skillfusion;
```

3. **Initialize Schema:**
The schema will be automatically created by Spring Boot on first run, or manually:
```bash
mysql -u root -p skillfusion < backend/skillfusion-backend/src/main/resources/schema.sql
```

4. **Update Credentials:**
Edit `backend/skillfusion-backend/src/main/resources/application.properties`:
```properties
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### MongoDB Setup

1. **Install MongoDB** and start the service

2. **Create Database:**
MongoDB will automatically create the database on first connection.

3. **Update Connection:**
Edit `microservices/chat-service/.env`:
```
MONGODB_URI=mongodb://localhost:27017/skillfusion_chat
```

---

## Backend Deployment (Spring Boot)

### Development Mode

```bash
cd backend/skillfusion-backend
mvn spring-boot:run
```

Backend runs on **http://localhost:8080**

### Production Build

```bash
cd backend/skillfusion-backend
mvn clean package
java -jar target/skillfusion-backend-1.0.0.jar
```

### Environment Variables

Set these in `application.properties` or as system environment variables:
- `spring.datasource.url`
- `spring.datasource.username`
- `spring.datasource.password`
- `jwt.secret`

---

## Frontend Deployment (React)

### Development Mode

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on **http://localhost:3000**

### Production Build

```bash
cd frontend
npm install
npm run build
```

Serve the `dist` folder with any static file server:
```bash
npm install -g serve
serve -s dist -p 3000
```

### Environment Variables

Update `src/utils/constants.js` for production URLs:
```javascript
export const API_BASE_URL = 'https://your-domain.com/api';
export const CHAT_SERVICE_URL = 'https://your-domain.com:3001';
```

---

## Chat Microservice (Node.js)

### Development Mode

```bash
cd microservices/chat-service
npm install
npm run dev
```

Service runs on **http://localhost:3001**

### Production

```bash
cd microservices/chat-service
npm install
npm start
```

Or use PM2 for process management:
```bash
npm install -g pm2
pm2 start src/index.js --name chat-service
pm2 logs chat-service
```

### Environment Variables

Create `.env` file:
```
PORT=3001
MONGODB_URI=mongodb://localhost:27017/skillfusion_chat
JWT_SECRET=your_secret_key
CORS_ORIGIN=http://localhost:3000
```

---

## Analytics Microservice (.NET)

### Development Mode

```bash
cd microservices/analytics-service
dotnet run
```

Service runs on **http://localhost:5000**

### Production Build

```bash
cd microservices/analytics-service
dotnet publish -c Release -o ./publish
cd publish
dotnet analytics-service.dll
```

### Environment Variables

Update `appsettings.json`:
```json
{
  "ConnectionStrings": {
    "MySQL": "Server=your-server;Database=skillfusion;User=user;Password=pass;"
  }
}
```

---

## Running All Services

### Option 1: Manual Start (Development)

Open 4 terminal windows:

```bash
# Terminal 1 - Backend
cd backend/skillfusion-backend
mvn spring-boot:run

# Terminal 2 - Frontend
cd frontend
npm run dev

# Terminal 3 - Chat Service
cd microservices/chat-service
npm start

# Terminal 4 - Analytics Service
cd microservices/analytics-service
dotnet run
```

### Option 2: Docker (Coming Soon)

```bash
docker-compose up -d
```

---

## Service Ports Summary

| Service | Port | URL |
|---------|------|-----|
| Spring Boot Backend | 8080 | http://localhost:8080 |
| React Frontend | 3000 | http://localhost:3000 |
| Chat Microservice | 3001 | http://localhost:3001 |
| Analytics Microservice | 5000 | http://localhost:5000 |
| MySQL | 3306 | localhost:3306 |
| MongoDB | 27017 | localhost:27017 |

---

## Verification Steps

### 1. Check MySQL Connection
```bash
mysql -u root -p
USE skillfusion;
SHOW TABLES;
```

### 2. Check MongoDB Connection
```bash
mongosh
use skillfusion_chat
show collections
```

### 3. Test Backend
```bash
curl http://localhost:8080/api/auth/test
```

### 4. Test Chat Service
```bash
curl http://localhost:3001/health
```

### 5. Test Analytics Service
```bash
curl http://localhost:5000/api/analytics/health
```

### 6. Access Frontend
Open browser: http://localhost:3000

---

## Troubleshooting

### Backend won't start
- Check MySQL is running
- Verify database credentials in `application.properties`
- Ensure Java 17+ is installed: `java -version`

### Frontend build fails
- Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check Node version: `node -v` (should be 18+)

### Chat service connection issues
- Verify MongoDB is running: `mongosh`
- Check port 3001 is not in use
- Review `.env` file configuration

### Analytics service errors
- Check .NET SDK: `dotnet --version`
- Verify MySQL connection string
- Ensure port 5000 is available

### CORS errors
- Update CORS origins in all backend services
- Match frontend URL exactly (no trailing slash)

---

## Production Deployment Tips

1. **Use Environment Variables** for all sensitive data
2. **Enable HTTPS** for all services
3. **Use Process Managers**: PM2 for Node.js, systemd for Spring Boot/.NET
4. **Set up Reverse Proxy**: Nginx or Apache
5. **Configure Firewalls**: Only expose necessary ports
6. **Enable Logging**: Configure centralized logging
7. **Database Backups**: Set up automated backups
8. **Monitoring**: Use tools like Prometheus, Grafana
9. **Load Balancing**: For high traffic scenarios
10. **CDN**: For frontend static assets

---

## Demo Account

For testing, use these credentials:
- **Email**: alice@example.com
- **Password**: password123

---

## Support

For issues, refer to:
- API Documentation: `docs/API.md`
- Architecture Diagram: `docs/ARCHITECTURE.md`
- Individual service README files
