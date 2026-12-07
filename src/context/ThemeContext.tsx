import { createContext, ReactNode, useContext, useState } from "react";

const lightColors = {
  text: "#1F2430",
  textSecondary: "#6B7280",
  background: "#F7F8FC",
  card: "#FFFFFF",
  border: "#E2E5EE",
  primary: "#4F46E5",
  primaryText: "#FFFFFF",
  secondary: "#EEF2FF",
  success: "#16A34A",
  danger: "#DC2626",
  warning: "#F59E0B",
  tabBar: "#FFFFFF",
};

const darkColors = {
  text: "#FFFFFF",
  textSecondary: "#B0B4BA",
  background: "#000000",
  card: "#212225",
  border: "#2E3135",
  primary: "#6366F1",
  primaryText: "#FFFFFF",
  secondary: "#292B40",
  success: "#22C55E",
  danger: "#EF4444",
  warning: "#FBBF24",
  tabBar: "#1A1A1A",
};

type ThemeColors = {
  text: string;
  textSecondary: string;
  background: string;
  card: string;
  border: string;
  primary: string;
  primaryText: string;
  secondary: string;
  success: string;
  danger: string;
  warning: string;
  tabBar: string;
};

type ThemeMode = "light" | "dark";

type ThemeContextType = {
  theme: ThemeMode;
  setTheme: (mode: ThemeMode) => void;
  colors: ThemeColors;
  isDark: boolean;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("light");

  const colors: ThemeColors = theme === "dark" ? darkColors : lightColors;

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        colors,
        isDark: theme === "dark",
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }

  return context;
}
