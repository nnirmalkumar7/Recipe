import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "../components/ThemeProvider";

const TestChild = () => <div>Test Child</div>;

describe("Shared Components", () => {
  it("ThemeProvider renders children correctly", () => {
    render(
      <ThemeProvider>
        <TestChild />
      </ThemeProvider>
    );

    expect(screen.getByText("Test Child")).toBeTruthy();
  });
});
