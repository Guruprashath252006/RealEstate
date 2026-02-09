# LuxeEstate - Real Estate Application

A modern, full-stack real estate application built with React, Django, and PostgreSQL behavior (using SQLite for dev).

## 🚀 One-Click Setup & Run

We have included automated scripts to make setting up and running the project easy.

### 1. First Time Setup
Run the `setup.bat` file located in the `backend/` folder. This will:
- Create a Python virtual environment.
- Install all dependencies.
- Set up the database.
- Seed the database with sample listings and users.

**Credentials created:**
- **Admin:** username: `admin`, password: `password123`
- **Agent:** username: `agent`, password: `password123`

### 2. Running the App
Double-click `start_app.bat` in the root folder.
- This opens two terminal windows (one for backend, one for frontend).
- Access the app at `http://localhost:5173`.

---

## Manual Setup (If scripts fail)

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

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher) & **npm**
- **Python** (v3.8 or higher)
- **Git**

You will also need a **Clerk** account for authentication keys.

### 1. Backend Setup

1.  **Navigate to the backend directory:**
    ```bash
    cd backend
    ```

2.  **Create and activate a virtual environment:**
    ```bash
    # Create virtual environment
    python -m venv venv

    # Activate on Windows
    .\venv\Scripts\activate

    # Activate on Mac/Linux
    source venv/bin/activate
    ```

3.  **Install dependencies:**
    ```bash
    pip install -r requirements.txt
    ```

4.  **Run migrations & seed data:**
    ```bash
    # Apply database migrations
    python manage.py migrate

    # Seed initial data (Creates admin user & sample listings)
    python manage.py seed_listings
    ```

5.  **Start the server:**
    ```bash
    python manage.py runserver
    ```
    The backend will be available at `http://127.0.0.1:8000/`.

### 2. Frontend Setup

1.  **Navigate to the frontend directory:**
    ```bash
    cd frontend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure Environment:**
    - Rename `.env.local.example` to `.env.local`.
    - Add your Clerk Publishable Key:
      ```
      VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
      ```

4.  **Start the development server:**
    ```bash
    npm run dev
    ```
    The frontend will be available at `http://localhost:5173`.

## 📡 API Endpoints

The backend exposes the following REST API endpoints:

- **Listings**: `GET /api/listings/`
- **Search**: `GET /api/listings/search/?keywords=pool&price=500000`
- **Details**: `GET /api/listings/{id}/`
- **Auth**: `POST /api/auth/login/`, `POST /api/auth/register/`


