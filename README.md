# 🏫 Lost & Found Campus Management System

A full-stack web application designed for schools to track and manage lost and found items. Built with **Node.js/Express** and **React**.

## ✨ Features
- **Full CRUD**: Report, view, edit, and delete lost/found items.
- **Search & Filter**: Quickly find items by name, description, or status.
- **Dynamic Data**: Fetches locations and users directly from the database.
- **Modern UI**: Clean, responsive design with "Toast" notifications and loading states.
- **Robust Backend**: SQLite database with foreign key support and initial data seeding.

## 🚀 Getting Started

### 1. Prerequisites
- Node.js installed on your machine.
- VS Code (recommended).

### 2. Backend Setup
1. Open the project folder in your terminal.
2. Navigate to the backend directory:
   ```bash
   cd backend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the server:
   ```bash
   node server.js
   ```
   The server will run at `http://localhost:5000`. It will automatically create and seed the `lost_and_found.db` SQLite file.

### 3. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. If you haven't initialized the React project yet, run:
   ```bash
   npx create-react-app .
   npm install axios
   ```
3. Copy the files from `src` (if not already there) and start the app:
   ```bash
   npm start
   ```
   The application will open at `http://localhost:3000`.

## 📂 Project Structure
- `backend/server.js`: API entry point.
- `backend/config/db.js`: Database and Seeding.
- `backend/controllers/`: Business logic.
- `backend/routes/`: API endpoints.
- `frontend/src/App.js`: Main frontend logic.
- `frontend/src/App.css`: Professional styling.
- `frontend/src/components/`: Reusable UI components.

## 🛠 Tech Stack
- **Frontend**: React, CSS3, Axios.
- **Backend**: Node.js, Express, SQLite3.
- **Database**: SQLite.
