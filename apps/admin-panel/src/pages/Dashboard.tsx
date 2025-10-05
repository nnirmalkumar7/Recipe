import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store/store.js";
import { setStatistics } from "../store/slices/adminSlice.js";
import "./Dashboard.css";

export const Dashboard = () => {
  const dispatch = useDispatch();
  const { statistics, loading } = useSelector(
    (state: RootState) => state.admin
  );

  useEffect(() => {
    // Mock data - replace with actual API calls
    dispatch(
      setStatistics({
        totalRecipes: 1247,
        pendingReviews: 23,
        totalUsers: 892,
        approvedToday: 8,
      })
    );
  }, [dispatch]);

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard">
      <div className="admin-header">
        <h1 className="admin-title">Admin Dashboard</h1>
        <p className="subtitle">Recipe Management System Overview</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{statistics.totalRecipes}</div>
          <div className="stat-label">Total Recipes</div>
        </div>

        <div className="stat-card urgent">
          <div className="stat-number">{statistics.pendingReviews}</div>
          <div className="stat-label">Pending Reviews</div>
        </div>

        <div className="stat-card">
          <div className="stat-number">{statistics.totalUsers}</div>
          <div className="stat-label">Total Users</div>
        </div>

        <div className="stat-card success">
          <div className="stat-number">{statistics.approvedToday}</div>
          <div className="stat-label">Approved Today</div>
        </div>
      </div>

      <div className="dashboard-sections">
        <div className="content-section">
          <h2 className="section-title">Recent Activity</h2>
          <div className="activity-list">
            <div className="activity-item">
              <span className="activity-icon">📝</span>
              <div className="activity-content">
                <p>
                  <strong>New Recipe Submission:</strong> "Chocolate Chip
                  Cookies" by Sarah Johnson
                </p>
                <span className="activity-time">2 hours ago</span>
              </div>
            </div>
            <div className="activity-item">
              <span className="activity-icon">✅</span>
              <div className="activity-content">
                <p>
                  <strong>Recipe Approved:</strong> "Beef Stir Fry" by Mike Chen
                </p>
                <span className="activity-time">4 hours ago</span>
              </div>
            </div>
            <div className="activity-item">
              <span className="activity-icon">👤</span>
              <div className="activity-content">
                <p>
                  <strong>New User Registration:</strong> Emma Wilson
                </p>
                <span className="activity-time">6 hours ago</span>
              </div>
            </div>
          </div>
        </div>

        <div className="content-section">
          <h2 className="section-title">Quick Actions</h2>
          <div className="quick-actions">
            <button className="action-btn primary">
              <span className="btn-icon">📋</span>
              Review Pending Recipes
            </button>
            <button className="action-btn secondary">
              <span className="btn-icon">👥</span>
              Manage Users
            </button>
            <button className="action-btn secondary">
              <span className="btn-icon">📊</span>
              View Reports
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
