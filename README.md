# Real Estate Listings Website

A modern, full-stack real estate application built with React, Django, and PostgreSQL behavior (using SQLite for dev).

## 🚀 Features

- **Property Search & Filtering**: Filter by price, location, bedrooms, etc.
- **Detailed Listings**: View property specifications and image galleries.
- **Agent Contact**: Integrated contact form for property inquiries.
- **Responsive UI**: Built with Tailwind CSS for mobile and desktop.
- **REST API**: Powerful backend API built with Django REST Framework.

## 🛠️ Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, React Router, Axios, Lucide React, Clerk.
- **Backend**: Python, Django, Django REST Framework.
- **Database**: SQLite (Dev) / PostgreSQL (Prod ready).

## 📦 Installation & Setup

### Prerequisites
- Node.js & npm
- Python 3.8+
- Clerk Account (for authentication)

### 1. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   # Windows
   .\venv\Scripts\activate
   # Mac/Linux
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install django djangorestframework django-cors-headers pillow djangorestframework-simplejwt
   ```
4. Run migrations:
   ```bash
   python manage.py migrate
   ```
5. Data Seeding:
   ```bash
   python manage.py seed_listings
   ```
6. Start the server:
   ```bash
   python manage.py runserver
   ```

### 2. Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Clerk:
   - Rename `.env.local.example` (or create `.env.local`)
   - Add your Clerk Publishable Key:
     ```
     VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
     ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## 📡 API Endpoints

- **Listings**: `GET /api/listings/`
- **Search**: `GET /api/listings/search/?keywords=pool&price=500000`
- **Details**: `GET /api/listings/{id}/`
- **Auth**: `POST /api/auth/login/`, `POST /api/auth/register/`

## 👥 Authors
- Developed by Antigravity
