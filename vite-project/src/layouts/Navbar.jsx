import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <nav>
        <NavLink to="/" className="navLink">
          Home
        </NavLink>
        <NavLink to="/cart" className="navLink">
          Cart
        </NavLink>
        <NavLink to="/login" className="navLink">
          Login
        </NavLink>
        <NavLink to="/logout" className="navLink">
          Logout
        </NavLink>
        <NavLink to="/reg" className="navLink">
          Registration
        </NavLink>
      </nav>
    </>
  );
};

export default Navbar;
