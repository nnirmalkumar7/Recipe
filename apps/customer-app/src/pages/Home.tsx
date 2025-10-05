import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { RootState, AppDispatch } from "../store/store";
import {
  fetchFeaturedRecipes,
  fetchRecipes,
} from "../store/slices/recipesSlice";
import { RecipeCard } from "../components/RecipeCard";
import { SearchBar } from "../components/SearchBar";
import "./Home.css";

export const Home = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { featuredRecipes, recipes, loading, error } = useSelector(
    (state: RootState) => state.recipes
  );

  useEffect(() => {
    dispatch(fetchFeaturedRecipes());
    dispatch(fetchRecipes({ page: 1, limit: 8 }));
  }, [dispatch]);

  if (loading) {
    return (
      <div className="home-loading">
        <div className="loading-spinner">Loading delicious recipes...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="home-error">
        <div className="error-message">
          <h2>Oops! Something went wrong</h2>
          <p>{error}</p>
          <button
            className="btn btn-primary"
            onClick={() => window.location.reload()}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Discover Amazing
              <span className="highlight"> Recipes</span>
            </h1>
            <p className="hero-subtitle">
              Explore thousands of delicious recipes from around the world. Find
              your next favorite dish and start cooking today!
            </p>
            <div className="hero-search">
              <SearchBar
                placeholder="What would you like to cook today?"
                className="hero-search-bar"
              />
            </div>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">10K+</span>
                <span className="stat-label">Recipes</span>
              </div>
              <div className="stat">
                <span className="stat-number">50+</span>
                <span className="stat-label">Cuisines</span>
              </div>
              <div className="stat">
                <span className="stat-number">1M+</span>
                <span className="stat-label">Happy Cooks</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Recipes Section */}
      {featuredRecipes.length > 0 && (
        <section className="featured-section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Featured Recipes</h2>
              <p className="section-subtitle">
                Hand-picked recipes that our community loves
              </p>
            </div>
            <div className="featured-grid">
              {featuredRecipes.slice(0, 4).map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} featured />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest Recipes Section */}
      <section className="latest-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Latest Recipes</h2>
            <p className="section-subtitle">
              Fresh new recipes added by our community
            </p>
          </div>
          <div className="recipes-grid">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
          <div className="section-footer">
            <Link to="/search" className="btn btn-primary">
              View All Recipes
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Browse by Category</h2>
            <p className="section-subtitle">
              Find recipes by your favorite cuisine or cooking style
            </p>
          </div>
          <div className="categories-grid">
            {[
              { name: "Italian", emoji: "🍝", count: 245 },
              { name: "Asian", emoji: "🍜", count: 189 },
              { name: "Mexican", emoji: "🌮", count: 156 },
              { name: "Mediterranean", emoji: "🥗", count: 134 },
              { name: "American", emoji: "🍔", count: 178 },
              { name: "Indian", emoji: "🍛", count: 167 },
            ].map((category) => (
              <Link
                key={category.name}
                to={`/search?cuisine=${encodeURIComponent(category.name)}`}
                className="category-card"
              >
                <div className="category-emoji">{category.emoji}</div>
                <h3 className="category-name">{category.name}</h3>
                <p className="category-count">{category.count} recipes</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
