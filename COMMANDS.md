# 🚀 Commands to Run the Project

## Quick Start Commands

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

## Prerequisites Setup

### 1. Database
```bash
createdb jobscraper
```

### 2. Backend Config
Edit `backend-java/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/jobscraper
spring.datasource.username=postgres
spring.datasource.password=postgres
jwt.secret=your-secret-key-minimum-256-bits-long
```

### 3. Frontend Config
Create `frontend/.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Access Points

- Frontend: http://localhost:3000
- Backend: http://localhost:8000
- Health: http://localhost:8000/health

## Troubleshooting

**Backend issues:**
- Check Java 17+: `java -version`
- Verify PostgreSQL is running
- Check database credentials

**Frontend issues:**
- Ensure backend is running
- Check `.env.local` file
- Clear browser cache

---

**All errors have been fixed! The project is ready to run.** ✅
