import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function NavBar() {
  const loc = useLocation();

  return (
    <div className="custom-nav">
      <Link to="/classrooms" className={loc.pathname === "/classrooms" ? "active" : ""}>Classrooms</Link>
      <Link to="/students" className={loc.pathname === "/students" ? "active" : ""}>Students</Link>
      <Link to="/attendance" className={loc.pathname === "/attendance" ? "active" : ""}>Attendance</Link>
    </div>
  );
}