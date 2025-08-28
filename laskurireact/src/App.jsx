import React from "react";
import { ThemeProvider } from "./ThemeContext";
import { LaskuriProvider } from "./laskuriContext";
import Laskuri from "./laskuri";
import ThemeToggleButton from "./ThemeToggleButton";

function App() {
  return (
    <ThemeProvider>
      <LaskuriProvider>
        <div>
          <h1>Tervetuloa Laskuri-sovellukseen</h1>
          <ThemeToggleButton />
          <Laskuri />
        </div>
      </LaskuriProvider>
    </ThemeProvider>
  );
}

export default App;