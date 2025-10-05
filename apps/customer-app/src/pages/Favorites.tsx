import { useSelector } from "react-redux";
import { RootState } from "../store/store";
import { RecipeCard } from "../components/RecipeCard";
import "./Favorites.css";

export const Favorites = () => {
  const { favorites } = useSelector((state: RootState) => state.favorites);

  if (favorites.length === 0) {
    return (
      <div className="favorites-page">
        <div className="container">
          <div className="favorites-empty">
            <div className="empty-icon">❤️</div>
            <h1>No favorites yet</h1>
            <p>Start exploring recipes and save your favorites here!</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="favorites-page">
      <div className="container">
        <div className="favorites-header">
          <h1>My Favorite Recipes</h1>
          <p>
            You have {favorites.length} favorite recipe
            {favorites.length !== 1 ? "s" : ""}
          </p>
        </div>

        <div className="favorites-grid">
          {favorites.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </div>
    </div>
  );
};
