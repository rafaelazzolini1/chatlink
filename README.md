# ChatLink

A modern, scalable microservices-based chat application that enables real-time messaging with user authentication, notifications, and profile management.

## 🎯 Overview

ChatLink is a distributed chat platform built on a microservices architecture. It separates concerns into independent, loosely coupled services that communicate through well-defined APIs. The application features a React/Next.js frontend and multiple Spring Boot backend services, providing a complete solution for real-time communication.

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (Next.js)                    │
│                                                          │
└──────────┬──────────────────────────────────────────────┘
           │ HTTP/REST
┌──────────▼──────────────────────────────────────────────┐
│                  API Gateway (Future)                    │
└──────────┬──────────────────────────────────────────────┘
           │
      ┌────┴───────────────────────────┐
      │                                │
┌─────▼──────────┐  ┌──────────────────▼──┐
│  Auth Service  │  │  User Service       │
└────────────────┘  └────────────────────┘
      │                       │
┌─────▼──────────┐  ┌────────▼────────────┐
│  Chat Service  │  │ Notification Service│
└────────────────┘  └─────────────────────┘
      │
   ┌──┴──────────────────────┐
   │                         │
┌──▼──────┐      ┌─────────▼─┐
│ Database│      │ Message Q │
└─────────┘      └───────────┘
```

### Services

| Service | Port | Purpose |
|---------|------|---------|
| **auth-service** | 8081 | User authentication, JWT token generation, OAuth2 resource server |
| **user-service** | 8082 | User profile management, user information retrieval |
| **chat-service** | 8083 | Real-time messaging, conversation management, message history |
| **notification-service** | 8084 | Push notifications, notification delivery, user alerts |
| **frontend** | 3000 | Next.js React application, user interface |

## 📋 Prerequisites

### Backend
- **Java 17** or higher
- **Maven 3.6.0** or higher
- **Spring Boot 3.2.5**
- **Spring Cloud 2023.0.3**

### Frontend
- **Node.js 18** or higher
- **npm**, **yarn**, or **pnpm**

### Optional
- Docker & Docker Compose (for containerized deployment)
- PostgreSQL or MySQL (for data persistence)

## 📁 Project Structure

```
chatlink/
├── auth-service/          # Authentication & Authorization microservice
│   ├── src/
│   ├── pom.xml
│   └── HELP.md
├── user-service/          # User management microservice
│   ├── src/
│   └── pom.xml
├── chat-service/          # Chat messaging microservice
│   ├── src/
│   └── pom.xml
├── notification-service/  # Notification delivery microservice
│   ├── src/
│   └── pom.xml
├── frontend/              # Next.js React application
│   ├── app/
│   ├── public/
│   ├── package.json
│   └── next.config.js
├── pom.xml               # Root Maven POM (parent)
└── README.md             # This file
```

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd chatlink
```

### 2. Backend Setup

#### Build all services:
```bash
# From root directory
mvn clean install -DskipTests
```

#### Run individual services:
```bash
# Terminal 1: Auth Service
cd auth-service
mvn spring-boot:run

# Terminal 2: User Service
cd user-service
mvn spring-boot:run

# Terminal 3: Chat Service
cd chat-service
mvn spring-boot:run

# Terminal 4: Notification Service
cd notification-service
mvn spring-boot:run
```

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

The frontend will be available at `http://localhost:3000`

## 🔧 Technologies Used

### Backend
- **Spring Boot 3.2.5** - Application framework
- **Spring Cloud** - Microservices ecosystem
- **Spring Security** - Authentication & authorization
- **Spring Data JPA** - Object-relational mapping
- **Spring Web** - REST API development
- **OAuth2 Resource Server** - Token-based authentication
- **Maven** - Build tool & dependency management

### Frontend
- **Next.js** - React framework with SSR/SSG
- **React** - UI library
- **TypeScript** - Type safety
- **Node.js** - Runtime environment

## 📚 Service Documentation

Each service has its own `HELP.md` file with detailed setup and configuration instructions:

- [Auth Service Setup](./auth-service/HELP.md)
- [User Service Setup](./user-service/HELP.md)
- [Chat Service Setup](./chat-service/HELP.md)
- [Notification Service Setup](./notification-service/HELP.md)
- [Frontend Setup](./frontend/README.md)

## 🔐 Authentication

ChatLink uses **OAuth2** and **JWT (JSON Web Tokens)** for authentication:

1. **Login Flow:**
   - User credentials → Auth Service
   - Auth Service validates & generates JWT
   - JWT returned to frontend
   - JWT sent with subsequent API requests

2. **Authorization:**
   - Each service verifies JWT token
   - Token contains user identity & permissions
   - Token expiry enforced

## 💬 API Endpoints

### Auth Service (`/api/auth`)
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/refresh` - Refresh JWT token
- `POST /api/auth/logout` - User logout

### User Service (`/api/users`)
- `GET /api/users/{id}` - Get user profile
- `PUT /api/users/{id}` - Update user profile
- `DELETE /api/users/{id}` - Delete user account
- `GET /api/users` - List users (paginated)

### Chat Service (`/api/chats`)
- `GET /api/chats` - Get user conversations
- `POST /api/chats` - Create new conversation
- `GET /api/chats/{id}/messages` - Get conversation messages
- `POST /api/chats/{id}/messages` - Send message

### Notification Service (`/api/notifications`)
- `GET /api/notifications` - Get user notifications
- `POST /api/notifications/{id}/read` - Mark notification as read
- `DELETE /api/notifications/{id}` - Delete notification

## 🛠️ Development

### Building

```bash
# Clean build of all services
mvn clean install

# Skip tests for faster builds
mvn clean install -DskipTests
```

### Running Tests

```bash
# Run all tests
mvn test

# Run specific service tests
cd auth-service
mvn test
```

### Code Structure

Each service follows a standard Spring Boot structure:
```
src/
├── main/
│   ├── java/com/chatlink/
│   │   ├── controller/    # REST controllers
│   │   ├── service/       # Business logic
│   │   ├── repository/    # Data access
│   │   ├── model/         # Entity models
│   │   ├── security/      # Security config
│   │   └── config/        # Application configuration
│   └── resources/
│       ├── application.yml    # Configuration
│       └── application-dev.yml # Dev profile
└── test/
    └── java/com/chatlink/
        └── ...            # Unit & integration tests
```

## 🔄 Service Communication

Services communicate via:
- **Synchronous:** REST APIs (HTTP)
- **Asynchronous:** Message Queue (Optional - for notifications)
- **Discovery:** Service registry (Future enhancement)

## 📦 Build & Deployment

### Docker (Optional)

```bash
# Build Docker image for a service
cd auth-service
docker build -t chatlink/auth-service:latest .

# Run with Docker Compose
docker-compose up
```

### Maven Packaging

```bash
# Create JAR files for deployment
mvn clean package

# JAR files will be in target/ directories of each service
```

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## 📝 Configuration

### Application Properties

Each service can be configured via `application.yml`:

```yaml
server:
  port: 8081
  
spring:
  application:
    name: auth-service
  datasource:
    url: jdbc:mysql://localhost:3306/chatlink
    username: root
    password: root
  jpa:
    hibernate:
      ddl-auto: update
```

### Environment Profiles

- **dev** - Development environment
- **test** - Testing environment  
- **prod** - Production environment

Activate with: `spring.profiles.active=dev`

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Linux/Mac: Kill process on port
lsof -ti:8081 | xargs kill -9

# Windows: Find and kill process
netstat -ano | findstr :8081
taskkill /PID <PID> /F
```

### Database Connection Issues
- Verify database is running
- Check connection string in `application.yml`
- Ensure database user has proper permissions

### Frontend Can't Reach Backend
- Verify all services are running on correct ports
- Check CORS configuration in services
- Verify API endpoints in frontend configuration

## 📄 License

This project is proprietary. All rights reserved.

## 👨‍💻 Author

Rafael Azzolini

## 📞 Support

For issues and questions, please open an issue in the repository or contact the development team.

---

**Last Updated:** May 2026

**Status:** Active Development 🚀
