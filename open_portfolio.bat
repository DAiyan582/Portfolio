@echo off
title Daiyan Rahman - Framer Portfolio Launcher
echo ======================================================
echo    Opening Daiyan Rahman's Portfolio...
echo ======================================================

:: Check if server is already responding on port 3000
powershell -Command "try { (Invoke-WebRequest -Uri 'http://localhost:3000' -UseBasicParsing -TimeoutSec 1).StatusCode } catch { exit 1 }" >nul 2>&1
if %ERRORLEVEL% equ 0 (
    start http://localhost:3000
    exit /b
)

:: If not running, start server.js with node
where node >nul 2>&1
if %ERRORLEVEL% equ 0 (
    start /b node "%~dp0server.js"
    timeout /t 1 /nobreak >nul
    start http://localhost:3000
) else (
    start "" "%~dp0index.html"
)
