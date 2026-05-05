@echo off
echo Starting AI Agent...
echo.

echo Checking if dependencies are installed...
if not exist "backend\node_modules" (
    echo Installing backend dependencies...
    cd backend
    call npm.cmd install
    if %errorlevel% neq 0 (
        echo Failed to install backend dependencies
        pause
        exit /b 1
    )
    cd ..
) else (
    echo Backend dependencies already installed.
)

if not exist "frontend\node_modules" (
    echo Installing frontend dependencies...
    cd frontend
    call npm.cmd install
    if %errorlevel% neq 0 (
        echo Failed to install frontend dependencies
        pause
        exit /b 1
    )
    cd ..
) else (
    echo Frontend dependencies already installed.
)

echo.
echo Starting servers...
echo Backend will run on http://localhost:3001
echo Frontend will run on http://localhost:3000
echo.

start cmd /k "cd /d %~dp0backend && call npm.cmd start"
timeout /t 3 /nobreak > nul
start cmd /k "cd /d %~dp0frontend && call npm.cmd run dev"

echo.
echo Servers are starting in separate windows...
echo If browsers don't open automatically, visit:
echo http://localhost:3000 (Frontend)
echo.
echo Press any key to exit this window (servers will continue running)...
pause > nul