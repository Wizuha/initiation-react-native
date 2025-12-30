import React, { useState } from "react";
import { createContext } from "react";

const themes = {
  light: {
    color: "black",
    backgroundColor: "white",
  },
  dark: {
    color: "white",
    backgroundColor: "black",
  },
};

const ThemeContext = createContext({ theme: themes.light });

const ThemeContextWrapper = ({ children }) => {
  const [theme, setTheme] = useState(themes.light);
  const toggleTheme = () => {
    setTheme(theme === themes.light ? themes.dark : themes.light);
  };
  const contextValue = {
    theme: theme,
    toggleTheme: toggleTheme,
  };
  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeContextWrapper;
export { ThemeContext };
