import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

interface RecipeStats {
  total: number;
  draft: number;
  pending_review: number;
  under_review: number;
  quality_review: number;
  approved_for_publishing: number;
  published: number;
  rejected: number;
}

interface Recipe {
  id: string;
  title: string;
  status: string;
  submittedAt: string;
  reviewNotes?: string;
}

export const Dashboard = () => {
  const [stats, setStats] = useState<RecipeStats | null>(null);
  const [recentRecipes, setRecentRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      // Fetch workflow statistics
      const statsResponse = await fetch(
        "http://localhost:8000/api/workflow/workflow/stats"
      );
      if (statsResponse.ok) {
        const statsData = await statsResponse.json();
        setStats(statsData.data);
      }

      // Fetch recent recipes by current user
      const recipesResponse = await fetch(
        "http://localhost:8000/api/workflow/recipes?author=creator1&limit=5"
      );
      if (recipesResponse.ok) {
        const recipesData = await recipesResponse.json();
        setRecentRecipes(recipesData.data.recipes);
      }
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "draft":
        return "#6c757d";
      case "pending_review":
        return "#ffc107";
      case "under_review":
        return "#fd7e14";
      case "quality_review":
        return "#6610f2";
      case "approved_for_publishing":
        return "#198754";
      case "published":
        return "#20c997";
      case "rejected":
        return "#dc3545";
      default:
        return "#6c757d";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "draft":
        return "Draft";
      case "pending_review":
        return "Pending Review";
      case "under_review":
        return "Under Review";
      case "quality_review":
        return "Quality Review";
      case "approved_for_publishing":
        return "Ready to Publish";
      case "published":
        return "Published";
      case "rejected":
        return "Rejected";
      default:
        return status;
    }
  };

  if (loading) {
    return (
      <div className="dashboard">
        <div className="container">
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Loading dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="container">
        <header className="dashboard-header">
          <h1>Creator Dashboard</h1>
          <p>
            Manage your recipes and track their progress through the review
            workflow
          </p>
        </header>

        {/* Statistics Overview */}
        {stats && (
          <div className="dashboard-grid">
            <div className="dashboard-card">
              <h3>Total Recipes</h3>
              <p className="dashboard-stat">{stats.total}</p>
            </div>
            <div className="dashboard-card">
              <h3>Published</h3>
              <p className="dashboard-stat">{stats.published}</p>
            </div>
            <div className="dashboard-card">
              <h3>In Review</h3>
              <p className="dashboard-stat">
                {stats.under_review + stats.quality_review}
              </p>
            </div>
            <div className="dashboard-card">
              <h3>Drafts</h3>
              <p className="dashboard-stat">{stats.draft}</p>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <section className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="action-buttons">
            <button className="btn-primary" onClick={() => navigate("/submit")}>
              📝 Submit New Recipe
            </button>
            <button
              className="btn-secondary"
              onClick={() => navigate("/recipes")}
            >
              📋 View All My Recipes
            </button>
            <button
              className="btn-secondary"
              onClick={() => window.open("http://localhost:3000", "_blank")}
            >
              👀 Preview Customer App
            </button>
          </div>
        </section>

        {/* Recent Recipes */}
        <section className="recent-recipes">
          <h2>Recent Recipes</h2>
          {recentRecipes.length > 0 ? (
            <div className="recipes-list">
              {recentRecipes.map((recipe) => (
                <div key={recipe.id} className="recipe-item">
                  <div className="recipe-info">
                    <h3>{recipe.title}</h3>
                    <p className="recipe-date">
                      Submitted{" "}
                      {new Date(recipe.submittedAt).toLocaleDateString()}
                    </p>
                    {recipe.reviewNotes && (
                      <p className="review-notes">📝 {recipe.reviewNotes}</p>
                    )}
                  </div>
                  <div className="recipe-status">
                    <span
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(recipe.status) }}
                    >
                      {getStatusLabel(recipe.status)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No recipes submitted yet. Ready to share your first recipe?</p>
              <button
                className="btn-primary"
                onClick={() => navigate("/submit")}
              >
                📝 Submit Your First Recipe
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
