#!/bin/bash
echo "Starting Java Backend Server..."
cd backend-java
if [ ! -d "target" ]; then
    echo "Building project..."
    ./mvnw clean install -DskipTests
fi
./mvnw spring-boot:run
