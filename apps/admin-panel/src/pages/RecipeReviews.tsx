import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store/store.js";
import {
  setPendingRecipes,
  approveRecipe,
  rejectRecipe,
} from "../store/slices/adminSlice.js";
import type { UserRole } from "../../../../shared/types";

export const RecipeReviews = () => {
  const dispatch = useDispatch();
  const { pendingRecipes, loading } = useSelector(
    (state: RootState) => state.admin
  );

  useEffect(() => {
    // Mock data - replace with actual API calls
    const mockRecipes = [
      {
        id: "1",
        title: "Chocolate Chip Cookies",
        description: "Classic homemade chocolate chip cookies",
        submittedBy: {
          id: "user1",
          username: "sarahjohnson",
          firstName: "Sarah",
          lastName: "Johnson",
          email: "sarah@example.com",
          role: "creator" as UserRole,
          createdAt: new Date(),
          isActive: true,
        },
        submittedAt: new Date().toISOString(),
        reviewStatus: "pending" as const,
        ingredients: [],
        instructions: [],
        cookingTime: 25,
        prepTime: 15,
        servings: 24,
        difficulty: "Easy" as const,
        cuisineType: "American",
        tags: ["dessert", "cookies"],
        images: [],
        createdAt: new Date(),
        updatedAt: new Date(),
        authorId: "user1",
        status: "pending_review" as const,
      },
    ];
    dispatch(setPendingRecipes(mockRecipes));
  }, [dispatch]);

  const handleApprove = (id: string, notes?: string) => {
    dispatch(approveRecipe({ id, notes }));
  };

  const handleReject = (id: string, notes: string) => {
    dispatch(rejectRecipe({ id, notes }));
  };

  if (loading) {
    return <div className="loading">Loading reviews...</div>;
  }

  return (
    <div className="recipe-reviews">
      <h1>Recipe Reviews</h1>
      <p>Review and approve pending recipe submissions</p>

      {pendingRecipes.length === 0 ? (
        <div className="empty-state">
          <p>No recipes pending review</p>
        </div>
      ) : (
        <div className="reviews-list">
          {pendingRecipes.map((recipe) => (
            <div key={recipe.id} className="review-card">
              <h3>{recipe.title}</h3>
              <p>{recipe.description}</p>
              <p>
                Submitted by: {recipe.submittedBy.firstName}{" "}
                {recipe.submittedBy.lastName}
              </p>
              <p>Status: {recipe.reviewStatus}</p>

              <div className="review-actions">
                <button
                  onClick={() => handleApprove(recipe.id)}
                  className="approve-btn"
                >
                  Approve
                </button>
                <button
                  onClick={() => handleReject(recipe.id, "Needs improvement")}
                  className="reject-btn"
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
