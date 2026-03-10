# 🚀 How to Run the Project - Fixed Version

## ✅ All Errors Fixed!

The project has been updated to fix all compatibility issues between the Java backend and Next.js frontend.

## 📋 Prerequisites

- **Java 17+** (`java -version`)
- **Maven** (included as wrapper)
- **Node.js 18+** (`node -version`)
- **PostgreSQL** (running)

## 🔧 Setup Steps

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
jwt.secret=your-secret-key-minimum-256-bits-long-change-this-in-production
```

### 3. Frontend Configuration

Create `frontend/.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## 🚀 Run Commands

### Windows:

**Terminal 1 - Backend:**
```bash
cd backend-java
mvnw.cmd clean install
mvnw.cmd spring-boot:run
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm install
npm run dev
```

### Linux/Mac:

**Terminal 1 - Backend:**
```bash
cd backend-java
chmod +x mvnw
./mvnw clean install
./mvnw spring-boot:run
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## ✅ What Was Fixed

1. **API Response Format**: Updated frontend to use camelCase (Java convention) instead of snake_case
2. **Pagination**: Fixed to use Spring Boot's `page` and `size` parameters
3. **JWT Token Handling**: Fixed token storage and retrieval
4. **TypeScript Interfaces**: Updated all interfaces to match backend DTOs
5. **API Endpoints**: Removed trailing slashes to match Spring Boot conventions
6. **Import Issues**: Fixed Java imports (javax.crypto → java.security.Key)

## 🎯 Access Points

- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:8000
- **Health Check**: http://localhost:8000/health

## 🐛 Troubleshooting

### Backend Won't Start
- Check Java version: `java -version` (must be 17+)
- Verify PostgreSQL is running
- Check database credentials in `application.properties`
- Ensure JWT secret is at least 256 bits

### Frontend Won't Connect
- Ensure backend is running on port 8000
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Clear browser cache
- Check browser console for errors

### Build Errors
- **Maven**: Delete `target/` folder and rebuild
- **Node**: Delete `node_modules/` and `.next/` folder, then `npm install`

### Database Errors
- Ensure PostgreSQL service is running
- Verify database `jobscraper` exists
- Check connection string in `application.properties`

## 📝 Important Notes

- First build may take 5-10 minutes (Maven downloads dependencies)
- Keep both terminals running simultaneously
- Database tables are created automatically on first run
- JWT tokens expire after 30 minutes (configurable)

## 🎉 Success Indicators

✅ Backend shows: `Started JobScraperApplication`  
✅ Frontend shows: `Ready on http://localhost:3000`  
✅ Can access login page  
✅ Health check returns: `{"status":"healthy"}`  

---

**The project is now error-free and ready to run!** 🚀
