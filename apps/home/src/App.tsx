import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

const Navigation = () => (
  <nav className="home-nav">
    <div className="home-nav-brand">
      <h1>Recipe Hub</h1>
    </div>
    <div className="home-nav-links">
      <a
        href="http://localhost:3011"
        target="_blank"
        rel="noopener noreferrer"
        className="nav-link"
      >
        Browse Recipes
      </a>
      <a
        href="http://localhost:3012"
        target="_blank"
        rel="noopener noreferrer"
        className="nav-link"
      >
        Submit Recipe
      </a>
      <a
        href="http://localhost:3001"
        target="_blank"
        rel="noopener noreferrer"
        className="nav-link"
      >
        Admin
      </a>
    </div>
  </nav>
);

const Home = () => (
  <div className="home-page">
    <h2>Welcome to Recipe Management Platform</h2>
    <p>
      Discover, create, and share amazing recipes with our comprehensive recipe
      management system.
    </p>
    <div className="app-cards">
      <div className="app-card">
        <h3>Browse Recipes</h3>
        <p>
          Explore thousands of delicious recipes from our community of talented
          cooks and chefs.
        </p>
        <a
          href="http://localhost:3011"
          target="_blank"
          rel="noopener noreferrer"
          className="app-link"
        >
          Start Browsing
        </a>
      </div>
      <div className="app-card">
        <h3>Share Your Recipes</h3>
        <p>
          Upload your favorite recipes and share them with food lovers around
          the world.
        </p>
        <a
          href="http://localhost:3012"
          target="_blank"
          rel="noopener noreferrer"
          className="app-link"
        >
          Submit Recipe
        </a>
      </div>
      <div className="app-card">
        <h3>Manage Platform</h3>
        <p>
          Administrative tools for managing recipes, users, and platform
          content.
        </p>
        <a
          href="http://localhost:3001"
          target="_blank"
          rel="noopener noreferrer"
          className="app-link"
        >
          Admin Access
        </a>
      </div>
    </div>

    <div className="features-info">
      <h3>Platform Features</h3>
      <div className="features-grid">
        <div className="feature-item">
          <h4>🔍 Recipe Search</h4>
          <p>Find recipes by ingredients, cuisine, or dietary preferences</p>
        </div>
        <div className="feature-item">
          <h4>⭐ Favorites</h4>
          <p>Save your favorite recipes for quick access</p>
        </div>
        <div className="feature-item">
          <h4>📝 Recipe Submission</h4>
          <p>Share your culinary creations with the community</p>
        </div>
        <div className="feature-item">
          <h4>👥 User Management</h4>
          <p>Complete user profiles and community features</p>
        </div>
      </div>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <div className="home-app">
        <Navigation />
        <main className="home-main">
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
