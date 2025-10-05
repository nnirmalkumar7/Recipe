import { useEffect } from "react";
import { useUIStore } from "../stores/uiStore";

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const { darkMode } = useUIStore();

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return <>{children}</>;
};
