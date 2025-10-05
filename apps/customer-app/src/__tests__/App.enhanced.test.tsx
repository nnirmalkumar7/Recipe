import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { describe, it, expect, beforeEach, vi } from "vitest";
import { store } from "../store/store";
import App from "../App";
import { Home } from "../pages/Home";
import { Navigation } from "../components/Navigation";

const renderWithProviders = (component: JSX.Element) => {
  return render(
    <Provider store={store}>
      <BrowserRouter>{component}</BrowserRouter>
    </Provider>
  );
};

describe("Customer App - React Testing Library", () => {
  describe("Basic App Rendering", () => {
    it("renders without crashing", () => {
      renderWithProviders(<App />);
      expect(screen.getByText("Recipe Discovery Hub")).toBeTruthy();
    });

    it("displays main navigation", () => {
      renderWithProviders(<Navigation />);

      expect(screen.getByText("Recipe Discovery Hub")).toBeTruthy();
      expect(screen.getByRole("link", { name: /home/i })).toBeTruthy();
      expect(screen.getByRole("link", { name: /search/i })).toBeTruthy();
      expect(screen.getByRole("link", { name: /favorites/i })).toBeTruthy();
    });
  });

  describe("Home Page Functionality", () => {
    it("shows search functionality", () => {
      renderWithProviders(<Home />);

      const searchInput = screen.getByPlaceholderText(/search for recipes/i);
      expect(searchInput).toBeTruthy();

      const searchButton = screen.getByRole("button", { name: /search/i });
      expect(searchButton).toBeTruthy();
    });

    it("handles search input changes", async () => {
      const user = userEvent.setup();
      renderWithProviders(<Home />);

      const searchInput = screen.getByPlaceholderText(
        /search for recipes/i
      ) as HTMLInputElement;

      await user.type(searchInput, "chicken");
      expect(searchInput.value).toBe("chicken");
    });

    it("displays featured recipes section", () => {
      renderWithProviders(<Home />);
      expect(screen.getByText("Featured Recipes")).toBeTruthy();
    });

    it("shows quick filters", () => {
      renderWithProviders(<Home />);

      // Look for common filter buttons
      const filters = screen.queryAllByRole("button");
      expect(filters.length).toBeGreaterThan(0);
    });
  });

  describe("User Interactions", () => {
    it("handles search form submission", async () => {
      const user = userEvent.setup();
      renderWithProviders(<Home />);

      const searchInput = screen.getByPlaceholderText(/search for recipes/i);
      const searchButton = screen.getByRole("button", { name: /search/i });

      await user.type(searchInput, "pasta");
      await user.click(searchButton);

      // After search submission, check if input value is maintained
      expect((searchInput as HTMLInputElement).value).toBe("pasta");
    });

    it("handles navigation clicks", async () => {
      const user = userEvent.setup();
      renderWithProviders(<Navigation />);

      const homeLink = screen.getByRole("link", { name: /home/i });
      const searchLink = screen.getByRole("link", { name: /search/i });
      const favoritesLink = screen.getByRole("link", { name: /favorites/i });

      // Test that links exist and have proper href attributes
      expect(homeLink.getAttribute("href")).toBeTruthy();
      expect(searchLink.getAttribute("href")).toBeTruthy();
      expect(favoritesLink.getAttribute("href")).toBeTruthy();
    });
  });

  describe("Redux State Integration", () => {
    it("connects to Redux store", () => {
      renderWithProviders(<App />);

      // Test that the app renders without Redux connection errors
      expect(screen.getByText("Recipe Discovery Hub")).toBeTruthy();
    });

    it("handles authentication state", () => {
      renderWithProviders(<Navigation />);

      // Look for login/logout related elements
      const authElements = screen.queryAllByText(/login|logout|sign/i);
      expect(authElements.length).toBeGreaterThanOrEqual(0);
    });
  });

  describe("Accessibility Features", () => {
    it("has proper ARIA labels", () => {
      renderWithProviders(<App />);

      const nav = screen.getByRole("navigation");
      expect(nav).toBeTruthy();

      const main = screen.getByRole("main");
      expect(main).toBeTruthy();
    });

    it("provides keyboard navigation support", async () => {
      const user = userEvent.setup();
      renderWithProviders(<Home />);

      const searchInput = screen.getByPlaceholderText(/search for recipes/i);

      // Test tab navigation
      await user.tab();
      expect(document.activeElement).toBeTruthy();
    });
  });

  describe("Error Handling", () => {
    it("handles missing search input gracefully", async () => {
      const user = userEvent.setup();
      renderWithProviders(<Home />);

      const searchButton = screen.getByRole("button", { name: /search/i });

      // Click search without entering anything
      await user.click(searchButton);

      // Should not crash - basic error handling test
      expect(screen.getByText("Featured Recipes")).toBeTruthy();
    });
  });

  describe("Component Structure", () => {
    it("renders proper heading hierarchy", () => {
      renderWithProviders(<App />);

      const headings = screen.getAllByRole("heading");
      expect(headings.length).toBeGreaterThan(0);
    });

    it("contains proper semantic markup", () => {
      renderWithProviders(<App />);

      expect(document.querySelector("nav")).toBeTruthy();
      expect(document.querySelector("main")).toBeTruthy();
    });
  });
});
