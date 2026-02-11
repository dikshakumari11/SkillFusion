@echo off
echo ========================================
echo SkillFusion Frontend Setup
echo ========================================
echo.

cd /d "%~dp0"

echo Step 1: Killing any running Vite processes...
taskkill /F /IM node.exe /FI "WINDOWTITLE eq vite*" 2>nul

echo Step 2: Cleaning npm cache...
call npm cache clean --force

echo Step 3: Installing dependencies with Vite 5.0.8...
call npm install

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo To start the frontend, run:
echo npm run dev
echo.
pause
