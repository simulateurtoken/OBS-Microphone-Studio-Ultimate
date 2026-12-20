@echo off
cd /d "%~dp0"
where npm >nul 2>nul || (echo Installez Node.js LTS & pause & exit /b 1)
if not exist node_modules call npm install
call npm start
pause
