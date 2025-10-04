import React from "react";
import { FiHome, FiSend, FiHeart, FiUser } from "react-icons/fi";

function NavBarComponent() {
  return (
    <nav className="navbar">
      <h2>Instagram</h2>
      <input type="text" placeholder="Search" />
      <div className="navbar-icons">
        <FiHome size={22} />
        <FiSend size={22} />
        <FiHeart size={22} />
        <FiUser size={22} />
      </div>
    </nav>
  );
}

export default NavBarComponent;

