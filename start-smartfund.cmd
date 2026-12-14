@echo off
rem Starts the SmartFund API and web app. Keep both windows open while you use it.
cd /d "%~dp0"
start "SmartFund API" cmd /k dotnet run --project SmartFund.API --launch-profile http
start "SmartFund Web" cmd /k npm --prefix SmartFund.Web run dev
timeout /t 20 /nobreak >nul
start "" http://localhost:5173
