import { useEffect, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../store/store";
import { searchRecipes, setFilters } from "../store/slices/recipesSlice";
import { RecipeCard } from "../components/RecipeCard";
import { SearchBar } from "../components/SearchBar";
import "./SearchResults.css";

export const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const dispatch = useDispatch<AppDispatch>();
  const { searchResults, loading, error, filters, pagination } = useSelector(
    (state: RootState) => state.recipes
  );

  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const query = searchParams.get("q") || "";
    const cuisine = searchParams.get("cuisine") || "";

    if (query || cuisine) {
      const newFilters = {
        ...filters,
        query,
        cuisineType: cuisine ? [cuisine] : [],
      };

      dispatch(setFilters(newFilters));
      dispatch(
        searchRecipes({
          filters: newFilters,
          page: currentPage,
          limit: 12,
        })
      );
    }
  }, [location.search, currentPage, dispatch]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  if (loading) {
    return (
      <div className="search-results-loading">
        <div className="container">
          <div className="loading">Searching recipes...</div>
        </div>
      </div>
    );
  }

  const query = searchParams.get("q");
  const cuisine = searchParams.get("cuisine");
  const resultsText = query
    ? `"${query}"`
    : cuisine
    ? `${cuisine} cuisine`
    : "all recipes";

  return (
    <div className="search-results">
      <div className="container">
        <div className="search-header">
          <h1>Search Results</h1>
          <p>
            {searchResults.length > 0
              ? `Found ${pagination.totalItems} recipe${
                  pagination.totalItems !== 1 ? "s" : ""
                } for ${resultsText}`
              : `No recipes found for ${resultsText}`}
          </p>

          <div className="search-bar-container">
            <SearchBar />
          </div>
        </div>

        {error && (
          <div className="error">
            <p>{error}</p>
          </div>
        )}

        {searchResults.length === 0 && !loading ? (
          <div className="no-results">
            <div className="no-results-icon">🔍</div>
            <h2>No recipes found</h2>
            <p>
              Try adjusting your search terms or browse our featured recipes.
            </p>
          </div>
        ) : (
          <>
            <div className="results-grid">
              {searchResults.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>

            {pagination.totalPages > 1 && (
              <div className="pagination">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="btn btn-outline"
                >
                  Previous
                </button>

                <span className="pagination-info">
                  Page {currentPage} of {pagination.totalPages}
                </span>

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === pagination.totalPages}
                  className="btn btn-outline"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
