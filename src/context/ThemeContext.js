import { createContext, useContext, useState, useMemo } from "react";
import { getTheme } from "../utils/theme";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(true);
  const theme = useMemo(() => getTheme(dark), [dark]);
  const toggleDark = () => setDark((d) => !d);

  return (
    <ThemeContext.Provider value={{ dark, theme, toggleDark }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
