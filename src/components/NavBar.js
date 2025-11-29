import React from "react";
import { Link } from "react-router-dom"; 
import { ButtonMobile } from "./Button";
import logo from "../images/logo.svg";
import iconHamburger from "../images/icon-hamburger.svg";

function NavBar() {
  return (
    <header className="navbar-logo-container">
      <div className="room-logo">
        <img src={logo} alt="nav-logo" />
      </div>

      <nav className="nav-bar">
        <Link to="/">home</Link>
        <Link to="/shop" className="menu">
          shop
        </Link>
        <Link to="/about" className="menu">
          about
        </Link>
        <Link to="/contact" className="menu">
          contact
        </Link>
      </nav>

      <div className="hamburger-icon">
        <img src={iconHamburger} alt="icon-hamburger" />
      </div>
      <ButtonMobile />
    </header>
  );
}

export default NavBar;
