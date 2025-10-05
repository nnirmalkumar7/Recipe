import { Link } from "react-router-dom";

export const Navigation = () => {
  return (
    <nav className="navigation">
      <div className="nav-container">
        <Link to="/" className="nav-brand">
          Recipe Creator
        </Link>
        <div className="nav-links">
          <Link to="/" className="nav-link">
            Dashboard
          </Link>
          <Link to="/submit" className="nav-link">
            Submit Recipe
          </Link>
          <Link to="/my-recipes" className="nav-link">
            My Recipes
          </Link>
        </div>
      </div>
    </nav>
  );
};
