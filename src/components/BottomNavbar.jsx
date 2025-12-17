import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./BottomNavbar.css";

const BottomNavbar = () => {
  const location = useLocation();

  return (
    <nav className="bottom-navbar">
      <ul className="nav-links">
        <li>
          <Link to="/" className={location.pathname === "/" ? "active" : ""}>
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/about"
            className={location.pathname === "/about" ? "active" : ""}
          >
            About
          </Link>
        </li>
        <li>
          <Link
            to="/services"
            className={location.pathname === "/services" ? "active" : ""}
          >
            Services
          </Link>
        </li>
        <li>
          <Link
            to="/products"
            className={location.pathname === "/products" ? "active" : ""}
          >
            Products
          </Link>
        </li>

        <li>
          <Link
            to="/portfolio"
            className={location.pathname === "/portfolio" ? "active" : ""}
          >
            Portfolio
          </Link>
        </li>

        <li>
          <Link
            to="/innovation"
            className={location.pathname === "/innovation" ? "active" : ""}
          >
            Innovation
          </Link>
        </li>

        <li>
          <Link
            to="/clients"
            className={location.pathname === "/clients" ? "active" : ""}
          >
            Clients
          </Link>
        </li>

        <li>
          <Link
            to="/contact"
            className={location.pathname === "/contact" ? "active" : ""}
          >
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default BottomNavbar;
