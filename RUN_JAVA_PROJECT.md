# 🚀 How to Run the Java Full Stack Project

## ⚡ Quick Commands

### **Windows:**

**Terminal 1 (Backend):**
```bash
start-backend-java.bat
```

**Terminal 2 (Frontend):**
```bash
start-frontend.bat
```

### **Linux/Mac:**

**Terminal 1 (Backend):**
```bash
chmod +x start-backend-java.sh
./start-backend-java.sh
```

**Terminal 2 (Frontend):**
```bash
chmod +x start-frontend.sh
./start-frontend.sh
```

---

## 📋 First-Time Setup

### 1. Install Prerequisites

- **Java 17+**: Download from [Oracle](https://www.oracle.com/java/technologies/downloads/) or [OpenJDK](https://adoptium.net/)
- **Maven**: Usually comes with the project (mvnw wrapper)
- **Node.js 18+**: Download from [nodejs.org](https://nodejs.org/)
- **PostgreSQL**: Install and start the service

### 2. Setup Database

```bash
# Create database
createdb jobscraper

# Or using psql:
psql -U postgres
CREATE DATABASE jobscraper;
\q
```

### 3. Configure Backend

Edit `backend-java/src/main/resources/application.properties`:

```properties
# Update these values:
spring.datasource.url=jdbc:postgresql://localhost:5432/jobscraper
spring.datasource.username=your_username
spring.datasource.password=your_password
jwt.secret=your-secret-key-minimum-256-bits-long
```

### 4. Configure Frontend

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 5. Install Dependencies

**Backend (automatic with mvnw):**
```bash
cd backend-java
./mvnw clean install
```

**Frontend:**
```bash
cd frontend
npm install
```

---

## 🎯 Running the Application

### Option 1: Using Scripts (Recommended)

Open **TWO terminals** and run the scripts as shown above.

### Option 2: Manual Commands

**Terminal 1 - Backend:**
```bash
cd backend-java
./mvnw spring-boot:run
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

---

## ✅ Verify Installation

1. **Backend Health**: http://localhost:8000/health
2. **Frontend**: http://localhost:3000
3. **API Root**: http://localhost:8000/

---

## 🔧 Troubleshooting

### Java Not Found
```bash
# Check Java version
java -version

# Should show Java 17 or higher
# If not, install Java 17+
```

### Maven Wrapper Issues
```bash
# Make wrapper executable (Linux/Mac)
chmod +x backend-java/mvnw

# Or use system Maven
cd backend-java
mvn clean install
mvn spring-boot:run
```

### Database Connection Error
- Ensure PostgreSQL is running
- Check credentials in `application.properties`
- Verify database exists: `psql -l | grep jobscraper`

### Port Already in Use
```bash
# Windows - Find process using port 8000
netstat -ano | findstr :8000

# Linux/Mac - Find process using port 8000
lsof -i :8000

# Kill the process or change port in application.properties
```

### Frontend Build Errors
```bash
cd frontend
rm -rf node_modules .next
npm install
npm run dev
```

---

## 📝 Important Notes

- **Keep both terminals running** - Backend and Frontend must run simultaneously
- **Database must be running** - PostgreSQL service must be started
- **Java 17+ required** - Check with `java -version`
- **First run may take time** - Maven downloads dependencies on first build

---

## 🎉 Success Indicators

✅ Backend shows: "Started JobScraperApplication"  
✅ Frontend shows: "Ready on http://localhost:3000"  
✅ Can access http://localhost:3000/login  
✅ Health check returns: `{"status":"healthy"}`  

**You're all set!** 🚀

---

For more details, see [README_JAVA.md](README_JAVA.md)
