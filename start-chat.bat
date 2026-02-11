@echo off
echo Starting SkillFusion Chat Service...
cd /d "%~dp0microservices\chat-service"
call npm start
