import React from "react";
import Dashboard from "./components/Dashboard";
import ThemeToggleButton from "./components/ThemeToggleButton";

function App() {
  return (
    <div className="app-container">
      <h1>Theme Toggle Task</h1>
      <ThemeToggleButton />
      <Dashboard />
    </div>
  );
}

export default App;
