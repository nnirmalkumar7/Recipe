import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store/store.js";
import { logout } from "../store/slices/authSlice.js";
import { SearchBar } from "./SearchBar";
import { useUIStore } from "../../../../shared/stores/uiStore";
import "./Navigation.css";

export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Zustand UI store
  const { darkMode, toggleDarkMode, language, setLanguage } = useUIStore();

  const { isAuthenticated, user } = useSelector(
    (state: RootState) => state.auth
  );
  const { favorites } = useSelector((state: RootState) => state.favorites);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navigation">
      <div className="nav-container">
        <Link to="/" className="nav-brand">
          <span className="brand-icon">🍳</span>
          Recipe Hub
        </Link>
        <div className="nav-search">
          <SearchBar />
        </div>
        <div className={`nav-links ${isMenuOpen ? "nav-links-open" : ""}`}>
          <Link
            to="/"
            className="nav-link"
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>

          {isAuthenticated ? (
            <>
              <Link
                to="/favorites"
                className="nav-link favorites-link"
                onClick={() => setIsMenuOpen(false)}
              >
                Favorites
                {favorites.length > 0 && (
                  <span className="favorites-count">{favorites.length}</span>
                )}
              </Link>

              <div className="nav-user">
                <span className="user-greeting">Hi, {user?.firstName}!</span>
                <button className="btn btn-outline" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            </>
          ) : (
            <div className="nav-auth">
              <Link
                to="/login"
                className="btn btn-outline"
                onClick={() => setIsMenuOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="btn btn-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                Sign Up
              </Link>
            </div>
          )}

          {/* UI Controls */}
          <div className="nav-controls">
            <button
              className="theme-toggle"
              onClick={toggleDarkMode}
              aria-label="Toggle dark mode"
            >
              {darkMode ? "☀️" : "🌙"}
            </button>

            <select
              className="language-selector"
              value={language}
              onChange={(e) => setLanguage(e.target.value as any)}
            >
              <option value="en">🇺🇸 EN</option>
              <option value="es">🇪🇸 ES</option>
              <option value="fr">🇫🇷 FR</option>
              <option value="de">🇩🇪 DE</option>
              <option value="it">🇮🇹 IT</option>
            </select>
          </div>
        </div>{" "}
        <button
          className="nav-toggle"
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
        >
          <span className={`hamburger ${isMenuOpen ? "hamburger-active" : ""}`}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
      </div>
    </nav>
  );
};
