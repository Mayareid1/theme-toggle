import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { FaSun, FaMoon } from "react-icons/fa";

function ThemeToggleButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="toggle-container">
      <button className="toggle-button" onClick={toggleTheme}>
        {theme === "light" ? <FaMoon size={18} /> : <FaSun size={18} />}
        <span>{theme === "light" ? " Dark Mode" : " Light Mode"}</span>
      </button>
    </div>
  );
}

export default ThemeToggleButton;
