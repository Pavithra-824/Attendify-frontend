import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import NavBar from "./components/NavBar";
import Classrooms from "./pages/Classrooms";
import Students from "./pages/Students";
import Attendance from "./pages/Attendance";

export default function App() {
  return (
    <>
      <NavBar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Navigate to="/classrooms" replace />} />
          <Route path="/classrooms" element={<Classrooms />} />
          <Route path="/students" element={<Students />} />
          <Route path="/attendance" element={<Attendance />} />
        </Routes>
      </div>
    </>
  );
}
