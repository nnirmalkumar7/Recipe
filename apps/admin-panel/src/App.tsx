import { Routes, Route } from "react-router-dom";
import { Dashboard } from "./pages/Dashboard";
import { RecipeReviews } from "./pages/RecipeReviews";
import { UserManagement } from "./pages/UserManagement";
import { AdminLogin } from "./pages/AdminLogin";
import { Navigation } from "./components/Navigation";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Navigation />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/reviews" element={<RecipeReviews />} />
          <Route path="/users" element={<UserManagement />} />
          <Route path="/login" element={<AdminLogin />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
