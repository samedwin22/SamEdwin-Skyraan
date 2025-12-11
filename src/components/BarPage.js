import React, { useState } from "react";
import Logo from "../assets/logo.png";
import Bg from "../assets/BarMain.png";
import Proj1 from "../assets/Bar1.png";
import Proj2 from "../assets/Bar2.png";
import Proj3 from "../assets/Bar3.png";
import Proj4 from "../assets/Bar4.png";
import Proj5 from "../assets/Bar5.png";
import Proj6 from "../assets/Bar6.png";


export default function Dashboard({ setActivePage }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showSubmenu, setShowSubmenu] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [selectedImage, setSelectedImage] = useState(false);

  return (
    <div className="main-wrapper">

     
      <div className="dashboard-container">
        <div className="left-logo-area">
          <img src={Logo} alt="Ghats Interiors Logo" className="dashboard-logo" />
        </div>

        <div className="right-menu">
          <ul className="menu">
            <li onClick={() => setActivePage("dashboard")}>Home</li>
            <li>About</li>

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
                        
                        {/* 👇 ADDED CLICK HANDLERS */}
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


      <div className="bar" style={{ backgroundImage: `url(${Bg})` }}>
        
      </div>


      <div className="bar-section">
        <div className="bar-grid">

          {[Proj1, Proj2, Proj3, Proj4, Proj5, Proj6].map((img, index) => (
            <div className="project-card" key={index}>
              <img
                src={img}
                className="bar-img"
                onClick={() => setSelectedImage(img)}
              />
              <div className="project-card-content">
                <h3 className="project-card-title">Bar {index + 1}</h3>
                <p className="project-card-text">
                  Lorem Ipsum is simply dummy text of the printing industry.
                </p>
              </div>
            </div>
          ))}

        </div>
      </div>

      {selectedImage && (
        <div className="image-popup-overlay" onClick={() => setSelectedImage(null)}>
          <div className="image-popup-box" onClick={(e) => e.stopPropagation()}>
            <button
              className="image-popup-close"
              onClick={() => setSelectedImage(null)}
            >
              ×
            </button>
            <img src={selectedImage} className="expanded-image" />
          </div>
        </div>
      )}
      

      <div className="bar-footer-section">
        <div className="footer-left">
          <h4>OUR PROJECTS</h4>

          <div className="footer-projects">
            <div>
              <p>BAR</p>
              <p>BEDROOM</p>
              <p>OFFICE</p>
              <p>POOJA ROOM</p>
            </div>
            <div>
              <p>LIVING ROOM</p>
              <p>KITCHEN</p>
              <p>WALL PANELLING</p>
              <p>TV, VANITY & WARDROBES</p>
            </div>
          </div>
        </div>

        <div className="footer-center">
          <img src={Logo} className="footer-logo" />
        </div>

        <div className="footer-right">
          <h4>CONTACT US</h4>
          <p>📧 ghatsinteriors@gmail.com</p>
          <p>📞 +91 26556 565566</p>

          <p className="footer-address">
            Plot 22/23/24, Keeranatham IT Park Road,<br />
            Near TNEB Substation, Saravanampatti,<br />
            Coimbatore, TamilNadu 641035
          </p>
        </div>
      </div>

      
    </div>
  );
}
