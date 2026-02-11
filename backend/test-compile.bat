@echo off
set "JAVA_HOME=C:\Program Files\Java\jdk-17"
set "MAVEN_HOME=c:\Users\ACER\OneDrive\Desktop\SkillFusion\backend\tools\apache-maven-3.9.6"
set "PATH=%JAVA_HOME%\bin;%MAVEN_HOME%\bin;%PATH%"

echo ===== Testing Java 17 and Maven =====
java -version
echo.
echo ===== Compiling Backend =====
cd skillfusion-backend
mvn clean compile
pause
