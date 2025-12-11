import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./components/MainPage";
import BarPage from "./components/BarPage";
import AboutPage from "./components/AboutPage";

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");

  return (
    <div className="container">
      <Navbar setActivePage={setActivePage} />

      <div className="layout">
        <div className="main-content">

          {activePage === "dashboard" && (
            <Dashboard setActivePage={setActivePage} />
          )}

          {activePage === "about" && (
            <AboutPage setActivePage={setActivePage} />
          )}

          {activePage === "bar" && <BarPage />}
        </div>
      </div>
    </div>
  );
}
