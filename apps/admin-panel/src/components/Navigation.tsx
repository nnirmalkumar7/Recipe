import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store/store.js";
import { logout } from "../store/slices/authSlice.js";
import { useUIStore } from "../../../../shared/stores/uiStore";
import "./Navigation.css";

export const Navigation = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { darkMode, toggleDarkMode } = useUIStore();

  const { isAuthenticated, isAdmin, user } = useSelector(
    (state: RootState) => state.auth
  );

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  if (!isAuthenticated || !isAdmin) {
    return (
      <nav className="admin-nav">
        <div className="nav-container">
          <Link to="/login" className="nav-brand">
            <span className="brand-icon">⚙️</span>
            Admin Panel
          </Link>
        </div>
      </nav>
    );
  }

  return (
    <nav className="admin-nav">
      <div className="nav-container">
        <Link to="/" className="nav-brand">
          <span className="brand-icon">⚙️</span>
          Admin Panel
        </Link>

        <div className="nav-links">
          <Link to="/" className="nav-link">
            Dashboard
          </Link>
          <Link to="/reviews" className="nav-link">
            Recipe Reviews
          </Link>
          <Link to="/users" className="nav-link">
            User Management
          </Link>
        </div>

        <div className="nav-actions">
          <button
            onClick={toggleDarkMode}
            className="theme-toggle"
            title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          <div className="user-menu">
            <span className="user-name">
              Welcome, {user ? `${user.firstName} ${user.lastName}` : "Admin"}
            </span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
