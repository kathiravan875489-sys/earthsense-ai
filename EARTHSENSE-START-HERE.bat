@echo off
cd /d %~dp0
echo EarthSense AI starting... open http://localhost:3760
start http://localhost:3760
node server.mjs
pause
