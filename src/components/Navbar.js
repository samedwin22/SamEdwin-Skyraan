import { FaEnvelope, FaPhone } from "react-icons/fa";

export default function Navbar({ toggleSidebar }) {
  return (
    <nav className="navbar">
      <div className="left-section">

        <h2 className="dashboard-name">
          <FaEnvelope className="icon" />
          ghatsinteriors@gmail.com
        </h2>

        <h2 className="dashboard-name">
          <FaPhone className="icon" />
          +91 8122270799
        </h2>

        <h2 className="dashboard-name">
          <FaPhone className="icon" />
          +91 7025123626
        </h2>

      </div>
    </nav>
  );
}
