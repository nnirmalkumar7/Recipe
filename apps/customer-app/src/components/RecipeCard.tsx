import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Recipe } from "../../../../shared/types";
import { RootState } from "../store/store";
import {
  addToFavorites,
  removeFromFavorites,
} from "../store/slices/favoritesSlice";
import "./RecipeCard.css";

interface RecipeCardProps {
  recipe: Recipe;
  featured?: boolean;
  className?: string;
}

export const RecipeCard = ({
  recipe,
  featured = false,
  className = "",
}: RecipeCardProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const dispatch = useDispatch();
  const { favorites } = useSelector((state: RootState) => state.favorites);

  const isFavorited = favorites.some((fav) => fav.id === recipe.id);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isFavorited) {
      dispatch(removeFromFavorites(recipe.id));
    } else {
      dispatch(addToFavorites(recipe));
    }
  };

  const formatTime = (minutes: number) => {
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return remainingMinutes > 0
      ? `${hours}h ${remainingMinutes}m`
      : `${hours}h`;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case "easy":
        return "#2ecc71";
      case "medium":
        return "#f39c12";
      case "hard":
        return "#e74c3c";
      default:
        return "#95a5a6";
    }
  };

  return (
    <div
      className={`recipe-card ${
        featured ? "recipe-card-featured" : ""
      } ${className}`}
    >
      <Link to={`/recipe/${recipe.id}`} className="recipe-card-link">
        <div className="recipe-card-image">
          {recipe.images && recipe.images.length > 0 ? (
            <>
              {!imageLoaded && (
                <div className="recipe-card-placeholder">
                  <span className="placeholder-emoji">🍽️</span>
                </div>
              )}
              <img
                src={recipe.images[0]}
                alt={recipe.title}
                className={`recipe-image ${
                  imageLoaded ? "recipe-image-loaded" : ""
                }`}
                onLoad={() => setImageLoaded(true)}
                onError={() => setImageLoaded(true)}
              />
            </>
          ) : (
            <div className="recipe-card-placeholder">
              <span className="placeholder-emoji">🍽️</span>
            </div>
          )}

          <button
            className={`favorite-button ${
              isFavorited ? "favorite-button-active" : ""
            }`}
            onClick={handleFavoriteClick}
            aria-label={
              isFavorited ? "Remove from favorites" : "Add to favorites"
            }
          >
            <span className="favorite-icon">{isFavorited ? "❤️" : "🤍"}</span>
          </button>

          <div className="recipe-card-badges">
            <span
              className="difficulty-badge"
              style={{ backgroundColor: getDifficultyColor(recipe.difficulty) }}
            >
              {recipe.difficulty}
            </span>
          </div>
        </div>

        <div className="recipe-card-content">
          <h3 className="recipe-card-title">{recipe.title}</h3>

          <p className="recipe-card-description">{recipe.description}</p>

          <div className="recipe-card-meta">
            <div className="meta-item">
              <span className="meta-icon">⏱️</span>
              <span className="meta-text">
                {formatTime(recipe.cookingTime + recipe.prepTime)}
              </span>
            </div>

            <div className="meta-item">
              <span className="meta-icon">👥</span>
              <span className="meta-text">
                {recipe.servings} serving{recipe.servings !== 1 ? "s" : ""}
              </span>
            </div>

            {recipe.cuisineType && (
              <div className="meta-item">
                <span className="meta-icon">🌍</span>
                <span className="meta-text">{recipe.cuisineType}</span>
              </div>
            )}
          </div>

          {recipe.tags && recipe.tags.length > 0 && (
            <div className="recipe-card-tags">
              {recipe.tags.slice(0, 3).map((tag, index) => (
                <span key={index} className="recipe-tag">
                  {tag}
                </span>
              ))}
              {recipe.tags.length > 3 && (
                <span className="recipe-tag recipe-tag-more">
                  +{recipe.tags.length - 3}
                </span>
              )}
            </div>
          )}
        </div>
      </Link>
    </div>
  );
};
