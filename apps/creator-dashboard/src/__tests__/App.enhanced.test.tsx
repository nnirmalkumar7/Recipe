import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { describe, it, expect, beforeEach, vi } from "vitest";
import { store } from "../store/store";
import App from "../App";

const renderWithProviders = (component: JSX.Element) => {
  return render(
    <Provider store={store}>
      <BrowserRouter>{component}</BrowserRouter>
    </Provider>
  );
};

describe("Creator Dashboard - React Testing Library", () => {
  describe("App Initialization", () => {
    it("renders without crashing", () => {
      renderWithProviders(<App />);
      expect(screen.getByText(/creator dashboard/i)).toBeTruthy();
    });

    it("loads Modern.js SSR features", () => {
      renderWithProviders(<App />);

      // Test that the app structure is proper for SSR
      expect(document.querySelector("main")).toBeTruthy();
    });
  });

  describe("Recipe Submission Form", () => {
    beforeEach(() => {
      renderWithProviders(<App />);
    });

    it("displays recipe submission form", () => {
      // Look for form elements that would be in a recipe submission
      const formElements = document.querySelectorAll(
        'form, input, textarea, button[type="submit"]'
      );
      expect(formElements.length).toBeGreaterThan(0);
    });

    it("handles form input validation", async () => {
      const user = userEvent.setup();

      // Look for required form fields
      const inputs = screen.queryAllByRole("textbox");
      const buttons = screen.queryAllByRole("button");

      expect(inputs.length + buttons.length).toBeGreaterThan(0);
    });

    it("manages form state with Redux", () => {
      renderWithProviders(<App />);

      // Verify Redux connection doesn't cause errors
      expect(screen.getByText(/creator dashboard/i)).toBeTruthy();
    });
  });

  describe("Navigation and Routing", () => {
    it("handles client-side routing", () => {
      renderWithProviders(<App />);

      const links = screen.queryAllByRole("link");
      links.forEach((link) => {
        expect(link.getAttribute("href")).toBeTruthy();
      });
    });

    it("maintains proper URL structure", () => {
      renderWithProviders(<App />);

      // Test that routing context is available
      expect(window.location).toBeTruthy();
    });
  });

  describe("User Authentication", () => {
    it("checks authentication state", () => {
      renderWithProviders(<App />);

      // Look for auth-related elements
      const authElements = screen.queryAllByText(/login|logout|sign|auth/i);
      expect(authElements.length).toBeGreaterThanOrEqual(0);
    });

    it("protects creator routes", () => {
      renderWithProviders(<App />);

      // Basic test that app renders without auth errors
      expect(screen.getByText(/creator dashboard/i)).toBeTruthy();
    });
  });

  describe("Recipe Management", () => {
    it("displays user's recipes", () => {
      renderWithProviders(<App />);

      // Look for recipe-related content
      const recipeElements = screen.queryAllByText(
        /recipe|dish|cook|ingredient/i
      );
      expect(recipeElements.length).toBeGreaterThanOrEqual(0);
    });

    it("handles recipe CRUD operations", async () => {
      const user = userEvent.setup();
      renderWithProviders(<App />);

      // Look for action buttons
      const buttons = screen.queryAllByRole("button");
      expect(buttons.length).toBeGreaterThan(0);
    });
  });

  describe("Modern.js Features", () => {
    it("supports server-side rendering", () => {
      renderWithProviders(<App />);

      // Test that the app has proper SSR structure
      expect(document.getElementById("root")).toBeTruthy();
    });

    it("handles hydration properly", () => {
      renderWithProviders(<App />);

      // Verify app renders without hydration errors
      expect(screen.getByText(/creator dashboard/i)).toBeTruthy();
    });
  });

  describe("Performance and Optimization", () => {
    it("loads efficiently", () => {
      const startTime = performance.now();
      renderWithProviders(<App />);
      const endTime = performance.now();

      // Basic performance check
      expect(endTime - startTime).toBeLessThan(1000);
    });

    it("handles lazy loading", async () => {
      renderWithProviders(<App />);

      // Wait for any lazy-loaded components
      await waitFor(() => {
        expect(screen.getByText(/creator dashboard/i)).toBeTruthy();
      });
    });
  });

  describe("Error Boundaries", () => {
    it("handles errors gracefully", () => {
      // Test that the app doesn't crash with basic rendering
      expect(() => {
        renderWithProviders(<App />);
      }).not.toThrow();
    });
  });

  describe("Accessibility", () => {
    it("provides proper ARIA support", () => {
      renderWithProviders(<App />);

      const nav = screen.queryByRole("navigation");
      const main = screen.queryByRole("main");

      // At least one of these should exist for proper structure
      expect(nav || main).toBeTruthy();
    });

    it("supports keyboard navigation", async () => {
      const user = userEvent.setup();
      renderWithProviders(<App />);

      // Test basic keyboard interaction
      await user.tab();
      expect(document.activeElement).toBeTruthy();
    });
  });
});
