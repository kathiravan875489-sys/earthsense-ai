@echo off
setlocal
title EarthSense AI
cd /d "%~dp0"
echo ============================================
echo   EarthSense AI - Created by Team TITANS
echo ============================================
echo.
where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js is not installed on this laptop.
  echo.
  echo EarthSense needs Node.js ^(free^) to run.
  echo 1^) Download it from:  https://nodejs.org
  echo 2^) Install the LTS version ^(Next, Next, Finish^).
  echo 3^) Double-click EARTHSENSE-START-HERE.bat again.
  echo.
  pause
  exit /b 1
)
if not exist server.mjs (
  echo [ERROR] server.mjs file is missing.
  echo Please extract the full zip again into a new folder,
  echo then double-click EARTHSENSE-START-HERE.bat inside it.
  echo.
  pause
  exit /b 1
)
echo Starting EarthSense AI...
echo Your browser will open automatically.
echo If port 3760 is busy, the next free port is used automatically
echo and the correct address is shown below.
echo Keep this window open while using EarthSense.
echo Press Ctrl+C to stop.
echo.
set EARTHSENSE_OPEN=1
node server.mjs
echo.
echo EarthSense has stopped.
echo If you saw an error above, take a screenshot and send it for a fix.
echo To start again, double-click EARTHSENSE-START-HERE.bat
pause
