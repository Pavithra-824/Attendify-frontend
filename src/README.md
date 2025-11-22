# Attendify - Frontend Dashboard

## 📋 Overview
This is the **Frontend User Interface** for the Attendify system. It is a Single Page Application (SPA) built with **React** and **Vite**. It provides a clean, user-friendly dashboard for teachers to manage their classes and take attendance.

## 🚀 Tech Stack
* **Framework:** React.js
* **Build Tool:** Vite
* **Styling:** Custom CSS (Responsive & Clean UI)
* **API Client:** Axios
* **Routing:** React Router DOM

## ✨ Key Features
* **Classroom Dashboard:** View, add, and delete classes.
* **Student Management:**
    * Add students manually or **upload Excel files**.
    * View student lists filtered by class.
* **Take Attendance:**
    * Select a Class and Date.
    * Mark students **Present** or **Absent**.
    * View live summary counts (Total, Present, Absent).
* **Real-time Feedback:** Instant status updates without page reloads.

## 🛠️ Setup & Installation

### Prerequisites
* Node.js & npm installed
* The **Attendify Backend** must be running on port `8080`.

### 1. Install Dependencies
Open a terminal in the project folder and run:

npm install
2. Run the Application
Start the development server:

Bash

npm run dev
The application will typically open at http://localhost:5173.

📂 Project Structure
src/pages/ - Contains main views (Classrooms, Students, Attendance).

src/components/ - Reusable components like the Navigation Bar.

src/api/ - Axios configuration for backend communication.

src/styles.css - Global custom styling.

🔗 Backend Connection
This frontend is configured to talk to the backend at http://localhost:8080. You can change this configuration in src/api/api.js if needed.
