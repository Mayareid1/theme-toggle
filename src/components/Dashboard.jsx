import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Dashboard() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className="dashboard">
      <h1>Welcome ..</h1>
      <p>
        Your current theme is <strong>{theme}</strong>.
      </p>
    </div>
  );
}

export default Dashboard;
