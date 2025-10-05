import { Routes, Route } from "react-router-dom";
import { Dashboard } from "./pages/Dashboard.js";
import { RecipeSubmission } from "./pages/RecipeSubmission.js";
import { MyRecipes } from "./pages/MyRecipes.js";
import { Login } from "./pages/Login.js";
import { Navigation } from "./components/Navigation";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Navigation />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/submit" element={<RecipeSubmission />} />
          <Route path="/my-recipes" element={<MyRecipes />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
