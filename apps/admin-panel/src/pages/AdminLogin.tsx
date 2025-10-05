import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  loginStart,
  loginSuccess,
  loginFailure,
} from "../store/slices/authSlice.js";

export const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(loginStart());

    try {
      // Mock authentication - replace with actual API call
      if (email === "admin@recipe.com" && password === "admin123") {
        const mockUser = {
          id: "admin1",
          email: "admin@recipe.com",
          role: "admin" as const,
          username: "admin",
          firstName: "Admin",
          lastName: "User",
          createdAt: new Date(),
          isActive: true,
        };

        dispatch(
          loginSuccess({
            user: mockUser,
            token: "mock-admin-token",
          })
        );
        navigate("/");
      } else {
        dispatch(loginFailure("Invalid admin credentials"));
      }
    } catch (error) {
      dispatch(loginFailure("Login failed"));
    }
  };

  return (
    <div className="admin-login">
      <div className="login-container">
        <h1>Admin Login</h1>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="login-btn">
            Login as Admin
          </button>
        </form>
        <div className="demo-credentials">
          <p>
            <strong>Demo Credentials:</strong>
          </p>
          <p>Email: admin@recipe.com</p>
          <p>Password: admin123</p>
        </div>
      </div>
    </div>
  );
};
