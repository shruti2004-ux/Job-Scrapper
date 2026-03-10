# 🎯 START HERE - Java Full Stack Project

## ⚡ Quick Commands to Run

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

## 📋 One-Time Setup

### 1. Prerequisites
- ✅ Java 17+ installed (`java -version`)
- ✅ PostgreSQL installed and running
- ✅ Node.js 18+ installed

### 2. Database Setup
```bash
createdb jobscraper
```

### 3. Backend Configuration
Edit `backend-java/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/jobscraper
spring.datasource.username=postgres
spring.datasource.password=postgres
jwt.secret=your-secret-key-minimum-256-bits-long-change-this
```

### 4. Frontend Configuration
Create `frontend/.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

---

## 🚀 That's It!

Just run the start scripts in two terminals and you're ready to go!

- **Backend**: http://localhost:8000
- **Frontend**: http://localhost:3000

---

## 📚 Need More Help?

- **Detailed Guide**: [RUN_JAVA_PROJECT.md](RUN_JAVA_PROJECT.md)
- **Full Documentation**: [README_JAVA.md](README_JAVA.md)

---

**Happy Coding! 🎉**
