import { useState, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setFilters } from "../store/slices/recipesSlice";
import "./SearchBar.css";

interface SearchBarProps {
  onSearch?: (query: string) => void;
  placeholder?: string;
  className?: string;
}

export const SearchBar = ({
  onSearch,
  placeholder = "Search recipes...",
  className = "",
}: SearchBarProps) => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (query.trim()) {
      // Update filters in Redux
      dispatch(setFilters({ query: query.trim() }));

      // Navigate to search results
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);

      // Call optional onSearch callback
      onSearch?.(query.trim());
    }
  };

  const handleClear = () => {
    setQuery("");
    dispatch(setFilters({ query: "" }));
  };

  return (
    <form className={`search-bar ${className}`} onSubmit={handleSubmit}>
      <div className="search-input-wrapper">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="search-input"
        />

        {query && (
          <button
            type="button"
            className="search-clear"
            onClick={handleClear}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}

        <button type="submit" className="search-button" aria-label="Search">
          🔍
        </button>
      </div>
    </form>
  );
};
