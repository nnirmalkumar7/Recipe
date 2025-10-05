import { useState, FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  loginStart,
  loginSuccess,
  loginFailure,
} from "../store/slices/authSlice.js";
import "./Auth.css";

export const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    dispatch(loginStart());

    try {
      // Mock authentication for demo - replace with actual API call
      if (email === "creator@recipe.com" && password === "creator123") {
        const mockUser = {
          id: "creator1",
          email: "creator@recipe.com",
          role: "creator" as const,
          username: "sarahcreator",
          firstName: "Sarah",
          lastName: "Creator",
          createdAt: new Date(),
          isActive: true,
        };

        dispatch(
          loginSuccess({
            user: mockUser,
            token: "mock-creator-token",
          })
        );
        navigate("/");
      } else {
        throw new Error("Invalid credentials");
      }
    } catch (err: any) {
      const errorMessage =
        "Invalid credentials. Use creator@recipe.com / creator123";
      setError(errorMessage);
      dispatch(loginFailure(errorMessage));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <h1>Creator Login</h1>
          <p>Sign in to your Recipe Creator Dashboard</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary auth-submit"
            disabled={loading}
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className="demo-credentials">
          <p>
            <strong>Demo Credentials:</strong>
          </p>
          <p>Email: creator@recipe.com</p>
          <p>Password: creator123</p>
        </div>

        <div className="auth-footer">
          <p>
            Want to become a creator?{" "}
            <Link to="/register" className="auth-link">
              Apply here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
