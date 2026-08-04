@echo off
setlocal
cd /d "%~dp0"
title IP NOC Engineer - Local Server

echo ==========================================
echo        IP NOC Engineer Website
echo ==========================================
echo.

where py >nul 2>nul
if %errorlevel%==0 goto use_py

where python >nul 2>nul
if %errorlevel%==0 goto use_python

echo Python was not found on this PC.
echo.
echo Opening the website directly without localhost...
start "" "%~dp0index.html"
echo.
echo The website is now opened in offline mode.
echo For localhost hosting, install Python and run this file again.
echo.
pause
exit /b

:use_py
echo Starting server with the Windows Python launcher...
echo Website: http://127.0.0.1:8000
echo Keep this black window OPEN while using the website.
start "" "http://127.0.0.1:8000"
py -m http.server 8000 --bind 127.0.0.1
if errorlevel 1 goto server_error
exit /b

:use_python
echo Starting server with Python...
echo Website: http://127.0.0.1:8000
echo Keep this black window OPEN while using the website.
start "" "http://127.0.0.1:8000"
python -m http.server 8000 --bind 127.0.0.1
if errorlevel 1 goto server_error
exit /b

:server_error
echo.
echo The local server could not start.
echo Port 8000 may already be in use, or Python may be damaged.
echo Opening the website directly instead...
start "" "%~dp0index.html"
echo.
pause
