@echo off
echo ========================================
echo SkillFusion Backend - Debug Mode
echo ========================================
echo.

cd /d "%~dp0"

set "JAVA_HOME=C:\Program Files\Java\jdk-17"
set "MAVEN_HOME=%~dp0tools\apache-maven-3.9.6"
set "PATH=%JAVA_HOME%\bin;%MAVEN_HOME%\bin;%PATH%"

echo Java: %JAVA_HOME%
echo Maven: %MAVEN_HOME%
echo.
echo Starting backend...
echo.

cd skillfusion-backend
"%MAVEN_HOME%\bin\mvn.cmd" spring-boot:run

echo.
echo ========================================
echo Press any key to close...
pause
