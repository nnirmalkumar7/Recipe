import { Routes, Route } from "react-router-dom";
import { Navigation } from "./components/Navigation";
import { Home } from "./pages/Home.js";
import { RecipeDetail } from "./pages/RecipeDetail.js";
import { SearchResults } from "./pages/SearchResults.js";
import { Favorites } from "./pages/Favorites.js";
import { Login } from "./pages/Login.js";
import { Register } from "./pages/Register.js";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Navigation />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recipe/:id" element={<RecipeDetail />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
