# Job Scraper Platform - Java Full Stack

A production-level full-stack Java application built with Spring Boot backend and Next.js frontend.

## 🚀 Quick Start

### Prerequisites
- Java 17+
- Maven 3.6+
- Node.js 18+
- PostgreSQL

### Run the Project

**Windows:**
```bash
# Terminal 1 - Backend
start-backend-java.bat

# Terminal 2 - Frontend
start-frontend.bat
```

**Linux/Mac:**
```bash
# Terminal 1 - Backend
chmod +x start-backend-java.sh
./start-backend-java.sh

# Terminal 2 - Frontend
chmod +x start-frontend.sh
./start-frontend.sh
```

## 📋 Setup Instructions

### 1. Database Setup
```bash
createdb jobscraper
```

### 2. Backend Configuration
Edit `backend-java/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/jobscraper
spring.datasource.username=postgres
spring.datasource.password=postgres
jwt.secret=your-secret-key-min-256-bits
```

### 3. Frontend Configuration
Edit `frontend/.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 4. Build and Run

**Backend:**
```bash
cd backend-java
./mvnw clean install
./mvnw spring-boot:run
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## 🛠️ Tech Stack

### Backend
- **Spring Boot 3.2.0**
- **Spring Security** with JWT
- **Spring Data JPA**
- **PostgreSQL**
- **JSoup** for web scraping
- **Maven** for dependency management

### Frontend
- **Next.js 14** (App Router)
- **TypeScript**
- **TailwindCSS**
- **React Hook Form**

## 📁 Project Structure

```
backend-java/
├── src/main/java/com/jobscraper/
│   ├── controller/     # REST controllers
│   ├── service/        # Business logic
│   ├── repository/     # Data access
│   ├── model/          # Entity models
│   ├── dto/            # Data transfer objects
│   ├── security/       # Security configuration
│   └── scraper/         # Web scrapers
├── src/main/resources/
│   └── application.properties
└── pom.xml

frontend/
├── app/                # Next.js app router pages
├── components/         # React components
├── hooks/              # Custom hooks
└── lib/                # Utilities
```

## 🔑 API Endpoints

- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `GET /api/jobs` - List jobs (paginated)
- `POST /api/scraper/scrape` - Scrape jobs
- `GET /api/applications` - Get user applications
- `POST /api/applications` - Create application
- `GET /api/bookmarks` - Get bookmarks
- `POST /api/bookmarks` - Create bookmark
- `GET /api/profile` - Get profile
- `PATCH /api/profile` - Update profile

## 🎯 Features

✅ JWT Authentication  
✅ Job Scraping (LinkedIn, Naukri, Internshala, Unstop)  
✅ Application Tracking  
✅ Bookmarks  
✅ Profile Management  
✅ Resume Upload  
✅ AI Features (Job Summary, Resume Matching)  
✅ Dark Mode  

## 📝 Notes

- The Java backend uses Spring Boot's auto-configuration
- Database tables are created automatically on startup
- JWT tokens expire after 30 minutes (configurable)
- File uploads are stored in `uploads/` directory

## 🐛 Troubleshooting

**Backend won't start:**
- Check Java version: `java -version` (should be 17+)
- Verify PostgreSQL is running
- Check database credentials in `application.properties`

**Frontend won't connect:**
- Ensure backend is running on port 8000
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Verify CORS settings in backend

## 📚 Documentation

- Backend API: http://localhost:8000 (when running)
- Frontend: http://localhost:3000

---

Built with ❤️ using Spring Boot and Next.js
