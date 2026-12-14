@echo off
cd /d "%~dp0"
echo Starting hi.com.ly queue server...
echo.
where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js is not installed or not in PATH.
  echo Download it from https://nodejs.org
  echo.
  pause
  exit /b 1
)
node server.js
pause
