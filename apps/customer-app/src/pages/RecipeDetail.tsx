import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../store/store";
import { fetchRecipeById } from "../store/slices/recipesSlice";
import "./RecipeDetail.css";

export const RecipeDetail = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const { currentRecipe, loading, error } = useSelector(
    (state: RootState) => state.recipes
  );

  useEffect(() => {
    if (id) {
      dispatch(fetchRecipeById(id));
    }
  }, [dispatch, id]);

  if (loading) {
    return (
      <div className="recipe-detail-loading">
        <div className="loading">Loading recipe...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="recipe-detail-error">
        <div className="error">
          <h2>Recipe not found</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!currentRecipe) {
    return (
      <div className="recipe-detail-error">
        <div className="error">
          <h2>Recipe not found</h2>
          <p>The recipe you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="recipe-detail">
      <div className="container">
        <div className="recipe-header">
          <h1 className="recipe-title">{currentRecipe.title}</h1>
          <p className="recipe-description">{currentRecipe.description}</p>
        </div>

        <div className="recipe-content">
          <div className="recipe-image-section">
            {currentRecipe.images && currentRecipe.images.length > 0 && (
              <img
                src={currentRecipe.images[0]}
                alt={currentRecipe.title}
                className="recipe-main-image"
              />
            )}
          </div>

          <div className="recipe-info">
            <div className="recipe-meta">
              <div className="meta-card">
                <span className="meta-label">Prep Time</span>
                <span className="meta-value">{currentRecipe.prepTime} min</span>
              </div>
              <div className="meta-card">
                <span className="meta-label">Cook Time</span>
                <span className="meta-value">
                  {currentRecipe.cookingTime} min
                </span>
              </div>
              <div className="meta-card">
                <span className="meta-label">Servings</span>
                <span className="meta-value">{currentRecipe.servings}</span>
              </div>
              <div className="meta-card">
                <span className="meta-label">Difficulty</span>
                <span className="meta-value">{currentRecipe.difficulty}</span>
              </div>
            </div>

            <div className="recipe-ingredients">
              <h2>Ingredients</h2>
              <ul className="ingredients-list">
                {currentRecipe.ingredients.map((ingredient, index) => (
                  <li key={index} className="ingredient-item">
                    <span className="ingredient-quantity">
                      {ingredient.quantity} {ingredient.unit}
                    </span>
                    <span className="ingredient-name">{ingredient.name}</span>
                    {ingredient.optional && (
                      <span className="ingredient-optional">(optional)</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="recipe-instructions">
              <h2>Instructions</h2>
              <ol className="instructions-list">
                {currentRecipe.instructions.map((instruction, index) => (
                  <li key={index} className="instruction-item">
                    <span className="instruction-number">{index + 1}</span>
                    <span className="instruction-text">{instruction}</span>
                  </li>
                ))}
              </ol>
            </div>

            {currentRecipe.nutritionInfo && (
              <div className="recipe-nutrition">
                <h2>Nutrition Information</h2>
                <div className="nutrition-grid">
                  <div className="nutrition-item">
                    <span className="nutrition-label">Calories</span>
                    <span className="nutrition-value">
                      {currentRecipe.nutritionInfo.calories}
                    </span>
                  </div>
                  <div className="nutrition-item">
                    <span className="nutrition-label">Protein</span>
                    <span className="nutrition-value">
                      {currentRecipe.nutritionInfo.protein}g
                    </span>
                  </div>
                  <div className="nutrition-item">
                    <span className="nutrition-label">Carbs</span>
                    <span className="nutrition-value">
                      {currentRecipe.nutritionInfo.carbs}g
                    </span>
                  </div>
                  <div className="nutrition-item">
                    <span className="nutrition-label">Fat</span>
                    <span className="nutrition-value">
                      {currentRecipe.nutritionInfo.fat}g
                    </span>
                  </div>
                </div>
              </div>
            )}

            {currentRecipe.tags && currentRecipe.tags.length > 0 && (
              <div className="recipe-tags">
                <h3>Tags</h3>
                <div className="tags-list">
                  {currentRecipe.tags.map((tag, index) => (
                    <span key={index} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
