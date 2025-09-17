import React from "react";
import { NavLink, Link } from "react-router-dom";
import styles from "./navbar.module.css";

export default function Navbar() {
  return (
    <nav className={`navbar navbar-expand-lg navbar-dark fixed-top ${styles.nav}`}>
      <div className="container">
        <Link className={`navbar-brand ${styles.brand}`} to="/">Start Bootstrap</Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="mainNav">
          {/* ms-auto لتحريك المينيو لليمين + gap-4 بدل .menu */}
          <ul className="navbar-nav ms-auto gap-4">
            <li className="nav-item">
              <NavLink
                end
                to="/"
                className={({ isActive }) =>
                  `nav-link text-uppercase fw-bold ${styles.link} ${isActive ? "active" : ""}`
                }
              >
                Portfolio
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `nav-link text-uppercase fw-bold ${styles.link} ${isActive ? "active" : ""}`
                }
              >
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `nav-link text-uppercase fw-bold ${styles.link} ${isActive ? "active" : ""}`
                }
              >
                Contact
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}












/*import React from "react";
import { Link } from "react-router-dom";
import styles from "./navbar.module.css";

export default function Navbar() {
  return (
    <nav className={`navbar navbar-expand-lg navbar-dark fixed-top ${styles.nav}`}>
      <div className="container">
        <Link className={`navbar-brand ${styles.brand}`} to="/">Start Bootstrap</Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="mainNav">
          <ul className={`navbar-nav ms-auto ${styles.menu}`}>
            <li className="nav-item">
              <Link className={`nav-link ${styles.link}`} to="/">Portfolio</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${styles.link}`} to="/about">About</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${styles.link}`} to="/contact">Contact</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
  */