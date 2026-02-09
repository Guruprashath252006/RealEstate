@echo off
echo ===================================
echo Starting LuxeEstate Application
echo ===================================

cd /d "%~dp0"

echo Starting Backend Server...
start "LuxeEstate Backend" cmd /k "cd backend && venv\Scripts\activate && python manage.py runserver"

echo Starting Frontend Application...
start "LuxeEstate Frontend" cmd /k "cd frontend && npm run dev"

echo ===================================
echo App started!
echo Backend: http://localhost:8000
echo Frontend: http://localhost:5173
echo ===================================
pause
