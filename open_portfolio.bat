@echo off
title Daiyan Rahman - Portfolio Launcher
color 0b
echo ======================================================
echo    Launching Daiyan Rahman's Interactive Portfolio...
echo ======================================================

:: Check if server is already responding on port 3000
powershell -Command "try { (Invoke-WebRequest -Uri 'http://localhost:3000' -UseBasicParsing -TimeoutSec 1).StatusCode } catch { exit 1 }" >nul 2>&1
if %ERRORLEVEL% equ 0 (
    echo Local server is already running! Opening browser...
    start http://localhost:3000
    exit /b
)

:: If not running, start server.js with node
where node >nul 2>&1
if %ERRORLEVEL% equ 0 (
    echo Starting local web server...
    start /b node "%~dp0server.js"
    timeout /t 1 /nobreak >nul
    start http://localhost:3000
) else (
    echo Node.js not detected in PATH, opening index.html directly...
    start "" "%~dp0index.html"
)
