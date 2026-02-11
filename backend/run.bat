@echo off
echo ========================================
echo SkillFusion Backend Setup & Run
echo ========================================
echo.

cd /d "%~dp0"

set "JAVA_HOME=C:\Program Files\Java\jdk-17"
set "MAVEN_HOME=%~dp0tools\apache-maven-3.9.6"
set "PATH=%JAVA_HOME%\bin;%MAVEN_HOME%\bin;%PATH%"

echo Java Home: %JAVA_HOME%
echo Maven Home: %MAVEN_HOME%
echo.
echo Verifying Java version...
java -version
echo.
echo Step 1: Starting Spring Boot Backend...
echo.
cd skillfusion-backend
mvn spring-boot:run

pause
