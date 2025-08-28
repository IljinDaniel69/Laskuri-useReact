import React, { createContext, useReducer } from "react";

const initialState = { mode: "light" };

function themeReducer(state, action) {
  switch (action.type) {
    case "TOGGLE_THEME":
      return { mode: state.mode === "light" ? "dark" : "light" };
    default:
      throw new Error("Tuntematon toiminto: " + action.type);
  }
}

const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [state, dispatch] = useReducer(themeReducer, initialState);

  return (
    <ThemeContext.Provider value={{ state, dispatch }}>
      {children}
    </ThemeContext.Provider>
  );
}

export { ThemeContext, ThemeProvider };