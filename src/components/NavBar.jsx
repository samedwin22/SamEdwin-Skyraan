import React, { useState } from "react";
import Logo from "../assets/logo.png";

export default function Navbar({ setActivePage }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showSubmenu, setShowSubmenu] = useState(false);

  return (
    <div className="dashboard-container">
      <div className="left-logo-area">
        <img src={Logo} alt="Ghats Interiors Logo" className="dashboard-logo" />
      </div>

      <div className="right-menu">
        <ul className="menu">

          <li onClick={() => setActivePage("dashboard")}>Home</li>

          <li onClick={() => setActivePage("about")}>About</li>

          <li
            className="services-dropdown"
            onMouseEnter={() => setShowDropdown(true)}
            onMouseLeave={() => {
              setShowDropdown(false);
              setShowSubmenu(false);
            }}
          >
            Services

            {showDropdown && (
              <ul className="dropdown">

                <li
                  className="submenu-parent"
                  onMouseEnter={() => setShowSubmenu(true)}
                  onMouseLeave={() => setShowSubmenu(false)}
                >
                  Interior Design ▸

                  {showSubmenu && (
                    <ul className="submenu">
                      <li onClick={() => setActivePage("bar")}>Bar</li>
                      <li onClick={() => setActivePage("kitchen")}>Kitchen</li>
                      <li onClick={() => setActivePage("living")}>Living Room</li>
                      <li onClick={() => setActivePage("bedroom")}>Bedroom</li>
                    </ul>
                  )}
                </li>

                <li>Other Services</li>
              </ul>
            )}
          </li>

          <li>Contact</li>
        </ul>
      </div>
    </div>
  );
}
