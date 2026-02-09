@echo off
echo ===================================
echo Setting up LuxeEstate Backend
echo ===================================

cd /d "%~dp0"

if not exist venv (
    echo Creating virtual environment...
    python -m venv venv
)

echo Activating virtual environment...
call venv\Scripts\activate

echo Installing dependencies...
pip install -r requirements.txt

echo Applying migrations...
python manage.py migrate

echo Seeding database with initial data...
python manage.py seed_listings

echo ===================================
echo Setup Complete!
echo ===================================
pause
