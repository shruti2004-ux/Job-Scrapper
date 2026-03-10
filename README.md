# Job Scraper Platform - Java Full Stack

A production-level full-stack Java application built with Spring Boot backend and Next.js frontend for scraping job listings from multiple platforms.

## 🚀 Quick Start

### Prerequisites
- Java 17+
- Maven 3.6+ (or use Maven wrapper)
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
jwt.secret=your-secret-key-minimum-256-bits-long
```

### 3. Frontend Configuration
Create `frontend/.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:8000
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
Job Scraper Platform/
├── backend-java/          # Spring Boot backend
│   ├── src/main/java/
│   │   └── com/jobscraper/
│   │       ├── controller/ # REST controllers
│   │       ├── service/    # Business logic
│   │       ├── repository/# Data access
│   │       ├── model/     # Entity models
│   │       ├── dto/       # Data transfer objects
│   │       ├── security/  # Security config
│   │       └── scraper/   # Web scrapers
│   └── pom.xml
├── frontend/              # Next.js frontend
│   ├── app/              # Pages
│   ├── components/       # React components
│   └── hooks/            # Custom hooks
└── start-*.bat/sh        # Startup scripts
```

## 🔑 Features

- ✅ JWT Authentication
- ✅ Job Scraping (LinkedIn, Naukri, Internshala, Unstop)
- ✅ Job Dashboard with Pagination
- ✅ Application Tracking
- ✅ Bookmarks
- ✅ Profile Management
- ✅ Resume Upload
- ✅ AI Features (Job Summary, Resume Matching)
- ✅ Dark Mode

## 📚 Documentation

- **[START_HERE_JAVA.md](START_HERE_JAVA.md)** - Quick start guide
- **[RUN_JAVA_PROJECT.md](RUN_JAVA_PROJECT.md)** - Detailed setup instructions
- **[README_JAVA.md](README_JAVA.md)** - Complete documentation
- **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - Project overview

## 🎯 API Endpoints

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

## 🐛 Troubleshooting

**Backend won't start:**
- Check Java version: `java -version` (should be 17+)
- Verify PostgreSQL is running
- Check database credentials in `application.properties`

**Frontend won't connect:**
- Ensure backend is running on port 8000
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Verify CORS settings in backend

## 📝 License

This project is licensed under the MIT License.

---

Built with ❤️ using Spring Boot and Next.js
