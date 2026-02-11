@echo off
echo ========================================
echo SkillFusion Backend - Starting Server
echo ========================================
echo.

cd /d "%~dp0"

set "JAVA_HOME=C:\Program Files\Java\jdk-17"
set "MAVEN_HOME=%~dp0tools\apache-maven-3.9.6"
set "PATH=%JAVA_HOME%\bin;%MAVEN_HOME%\bin;%PATH%"

echo Java: %JAVA_HOME%
echo Maven: %MAVEN_HOME%
echo.
cd skillfusion-backend
mvn spring-boot:run

pause
