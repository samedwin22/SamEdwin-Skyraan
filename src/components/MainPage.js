import React, { useState } from "react";
import Logo from "../assets/logo.png";
import BarImg from "../assets/bar.png";
import BedroomImg from "../assets/bedroom.png";
import KitchenImg from "../assets/kitchen.png";
import LivingImg from "../assets/living.png";
import OfficeImg from "../assets/office.png";
import BathImg from "../assets/bathroom.png";
import PoojaImg from "../assets/pooja.png";
import OtherImg from "../assets/other.png";
import Bg from "../assets/bg.png";
import AboutImg from "../assets/about.png"; 
import IndiaMap from "../assets/tamilnadu.jpg";
import Proj1 from "../assets/project1.png";
import Proj2 from "../assets/project2.png";
import Proj3 from "../assets/project3.png";
import Proj4 from "../assets/project4.png";
import Proj5 from "../assets/project5.png";
import Proj6 from "../assets/project6.png";
import Brand1 from "../assets/brand1.png";
import Brand2 from "../assets/brand2.png";
import Brand3 from "../assets/brand3.png";
import Brand4 from "../assets/brand4.png";
import Brand5 from "../assets/brand5.png";
import User1 from "../assets/user1.png";
import User2 from "../assets/user2.png";
import User3 from "../assets/user3.png";
import { Mail, Phone, MapPin } from "lucide-react";


export default function Dashboard({ setActivePage }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showSubmenu, setShowSubmenu] = useState(false);
  const [showPopup, setShowPopup] = useState(false);


  const [previewImg, setPreviewImg] = useState(null);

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
                        <li onClick={() => setActivePage("bar")}>Bar</li>
                        <li onClick={() => setActivePage("kitchen")}>Kitchen</li>
                        <li onClick={() => setActivePage("living")}>Living Room</li>
                        <li onClick={() => setActivePage("bedroom")}>Bedroom</li>
                        <li onClick={() => setActivePage("bedroom")}>About</li>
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


      <div className="hero" style={{ backgroundImage: `url(${Bg})` }}>
        <div className="hero-content">
          <h1>Innovative and High-quality</h1>
          <h3>Interior fit-out & Furniture Solutions</h3>
        </div>

        <div className="services-grid">
          <div className="service-box" onClick={() => setPreviewImg(BarImg)}><img src={BarImg} /></div>
          <div className="service-box" onClick={() => setPreviewImg(BedroomImg)}><img src={BedroomImg} /></div>
          <div className="service-box" onClick={() => setPreviewImg(KitchenImg)}><img src={KitchenImg} /></div>
          <div className="service-box" onClick={() => setPreviewImg(LivingImg)}><img src={LivingImg} /></div>
          <div className="service-box" onClick={() => setPreviewImg(OfficeImg)}><img src={OfficeImg} /></div>
          <div className="service-box" onClick={() => setPreviewImg(BathImg)}><img src={BathImg} /></div>
          <div className="service-box" onClick={() => setPreviewImg(PoojaImg)}><img src={PoojaImg} /></div>
          <div className="service-box" onClick={() => setPreviewImg(OtherImg)}><img src={OtherImg} /></div>
        </div>

        <button className="estimate-btn" onClick={() => setShowPopup(true)}>
          Get an Estimate
        </button>
      </div>

      <div className="about-section">
        <div className="about-left">
          <h2>Totally Interior</h2>
          <h2>Fit-Out Joinery and Furniture</h2>

          <p>
            For over 12 years, Ghats Interiors has been a trusted leader in
            interior fit-out joinery and furniture manufacturing in Dubai.
            We specialize in creating bespoke interiors that seamlessly
            combine functionality with aesthetics, offering turnkey solutions
            from design to execution.
          </p>

          <button className="know-more-btn">Know More...</button>
        </div>

        <div className="about-right">
          <img src={AboutImg} alt="About section" className="about-image" onClick={() => setPreviewImg(AboutImg)} />
        </div>
      </div>


      <div className="expansion-section">
        <div className="expansion-left">
          <img src={IndiaMap} alt="Tamil Nadu Map" className="expansion-map" onClick={() => setPreviewImg(IndiaMap)} />
        </div>

        <div className="vertical-line"></div>

        <div className="expansion-right">
          <h1>We are Excited !!!</h1>

          <p>
            to bring our expertise to Coimbatore, Tamil Nadu, India,
            continuing our tradition of excellence in custom interior solutions.
          </p>

          <h3>Visit us at</h3>

          <div className="address-row">
            <p>
              Plot 22/23/24, Keeranatham IT Park Road, Near TNEB Substation,
              Saravanampatti, Coimbatore, TamilNadu 641035
            </p>
          </div>
        </div>
      </div>


      <div className="projects-section">
        <h2 className="projects-title">Check Our Awesome Projects</h2>

        <p className="projects-subtitle">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
        </p>

        <div className="projects-grid">
          <img src={Proj1} className="project-img" onClick={() => setPreviewImg(Proj1)} />
          <img src={Proj2} className="project-img" onClick={() => setPreviewImg(Proj2)} />
          <img src={Proj3} className="project-img" onClick={() => setPreviewImg(Proj3)} />
          <img src={Proj4} className="project-img" onClick={() => setPreviewImg(Proj4)} />
          <img src={Proj5} className="project-img" onClick={() => setPreviewImg(Proj5)} />
          <img src={Proj6} className="project-img" onClick={() => setPreviewImg(Proj6)} />
        </div>
      </div>

      <div className="brands-section">
        <h2 className="brands-title">Brands We Have Associated With</h2>

        <div className="brands-logos">
          <img src={Brand1} onClick={() => setPreviewImg(Brand1)} />
          <img src={Brand2} onClick={() => setPreviewImg(Brand2)} />
          <img src={Brand3} onClick={() => setPreviewImg(Brand3)} />
          <img src={Brand4} onClick={() => setPreviewImg(Brand4)} />
          <img src={Brand5} onClick={() => setPreviewImg(Brand5)} />
        </div>
      </div>

      <div className="testimonials-section">
        <h2 className="testimonials-title">Testimonials</h2>

        <p className="testimonials-subtitle">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
        </p>
      </div>

      <div className="testimonial-cards">
        <div className="testimonial-card">
          <img src={User1} className="testimonial-avatar" onClick={() => setPreviewImg(User1)} />
          <h3 className="testimonial-name">Esther Howard</h3>
          <p className="testimonial-text">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
        </div>

        <div className="testimonial-card">
          <img src={User2} className="testimonial-avatar" onClick={() => setPreviewImg(User2)} />
          <h3 className="testimonial-name">Annette Black</h3>
          <p className="testimonial-text">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
        </div>

        <div className="testimonial-card">
          <img src={User3} className="testimonial-avatar" onClick={() => setPreviewImg(User3)} />
          <h3 className="testimonial-name">Guy Hawkins</h3>
          <p className="testimonial-text">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
        </div>
      </div>


     <div className="footer-wrapper">

        <div className="footer-section">
          <div className="footer-row-1">
            <img
              src={Logo}
              className="footer-logo"
              onClick={() => setPreviewImg(Logo)}
            />
          </div>

          <div className="footer-row-2">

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

            <div className="footer-right">
              <h4>CONTACT US</h4>

              <p>
                <Mail size={18} className="footer-icon" />
                ghatsinteriors@gmail.com
              </p>

              <p>
                <Phone size={18} className="footer-icon" />
                +91 26556 565566
              </p>

              <p className="footer-address">
                <MapPin size={18} className="footer-icon" />
                Plot 22/23/24, Keeranatham IT Park Road,<br />
                Near TNEB Substation, Saravanampatti,<br />
                Coimbatore, TamilNadu 641035
              </p>
            </div>

          </div>
        </div>

  
        <div className="footer-bottom">
          © Copyright 2024
        </div>

      </div>




      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <button className="popup-close" onClick={() => setShowPopup(false)}>×</button>

            <h2 className="popup-title">Get an Estimate / Submit Enquiry</h2>

            <form className="popup-form">
              <label>Name</label>
              <input type="text" placeholder="Enter your name" required />

              <label>Email ID</label>
              <input type="email" placeholder="Enter your email" required />

              <label>Phone Number</label>
              <input type="tel" placeholder="Enter your phone number" required />

              <label>Service Looking For</label>
              <select>
                <option>Interior Design</option>
                <option>Modular Kitchen</option>
                <option>Full Home Interior</option>
                <option>Furniture Work</option>
                <option>Other</option>
              </select>

              <label>Message</label>
              <textarea rows="4" placeholder="Write your message..." />

              <button type="submit" className="send-btn">Send Enquiry</button>
            </form>
          </div>
        </div>
      )}

 
      {previewImg && (
        <div className="image-preview-overlay" onClick={() => setPreviewImg(null)}>
          <div className="image-preview-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-preview" onClick={() => setPreviewImg(null)}>×</button>
            <img src={previewImg} className="preview-full-image" />
          </div>
        </div>
      )}

    </div>
  );
}
