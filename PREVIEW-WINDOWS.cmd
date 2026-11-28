@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if %errorlevel% equ 0 (
  start "" "http://localhost:4173"
  node scripts\preview.mjs
  goto finish
)
where py >nul 2>nul
if %errorlevel% equ 0 (
  start "" "http://localhost:4173"
  py -m http.server 4173 --directory dist --bind 127.0.0.1
  goto finish
)
echo Install Node.js LTS, then run this file again.
:finish
pause
