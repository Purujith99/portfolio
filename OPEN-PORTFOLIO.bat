@echo off
cd /d "%~dp0."
REM Server runs in a new window — close that window when finished.
start "Portfolio server" cmd /k "python -m http.server 8080 --bind 127.0.0.1"
timeout /t 2 /nobreak >nul
start http://127.0.0.1:8080/
