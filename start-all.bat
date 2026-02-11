@echo off
echo ========================================
echo Starting SkillFusion - Full Stack App
echo ========================================
echo.

echo [1/2] Starting Backend on port 9090...
cd /d "%~dp0"
start "SkillFusion Backend" cmd /k "cd backend && start-server.bat"

timeout /t 5 /nobreak

echo [2/2] Starting Frontend on port 3000...
start "SkillFusion Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ========================================
echo SkillFusion Started Successfully!
echo ========================================
echo Backend: http://localhost:9090
echo Frontend: http://localhost:3000
echo.
echo Press any key to open the frontend in your browser...
pause
start http://localhost:3000
