@echo off
echo ========================================
echo SkillFusion Backend Setup & Run
echo ========================================
echo.

cd /d "%~dp0"

set "MAVEN_HOME=%~dp0backend\tools\apache-maven-3.9.6"
set "PATH=%MAVEN_HOME%\bin;%PATH%"

echo Maven Home: %MAVEN_HOME%
echo.
echo Step 1: Starting Spring Boot Backend...
echo.
cd backend\skillfusion-backend
call mvn spring-boot:run

pause
