import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function ThemeToggleButton() {
  const { state, dispatch } = useContext(ThemeContext);

  return (
    <button onClick={() => dispatch({ type: "TOGGLE_THEME" })}>
      Vaihda teema ({state.mode})
    </button>
  );
}

export default ThemeToggleButton;