@echo off
echo Starting Java Backend Server...
cd backend-java
if not exist target (
    echo Building project...
    call mvnw.cmd clean install -DskipTests
)
call mvnw.cmd spring-boot:run
