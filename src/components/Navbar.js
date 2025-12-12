import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { storage } from "../utils/storage";

const Navbar = () => {
  const loc = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(storage.get("skillx_user", null));
  const [setThemeColor] = useState(storage.get("skillx_theme", "#6b5cff"));

  

  function logout() {
    storage.remove("skillx_user");
    setUser(null);
    navigate("/");
  }

  function cycleColor() {
    // simple palette
    const palette = ["#6b5cff", "#ff6b6b", "#06b6d4", "#f59e0b", "#8b5cf6"];
    const current = storage.get("skillx_theme", "#6b5cff");
    const idx = palette.indexOf(current);
    const next = palette[(idx + 1) % palette.length];
    storage.set("skillx_theme", next);
    setThemeColor(next);
    document.documentElement.style.setProperty("--accent", next);
  }

  return (
    <nav className="navbar neu-nav">
      <div className="nav-left">
        <div className="logo neu-element">Skill-X</div>
        <div className="tagline">Global talent — soft UI</div>
      </div>

      <ul className="nav-right">
        <li className={loc.pathname === "/home" ? "active" : ""}><Link to="/">Home</Link></li>
        <li className={loc.pathname === "/browse" ? "active" : ""}><Link to="/browse">Browse</Link></li>
        <li className={loc.pathname === "/services" ? "active" : ""}><Link to="/services">Services</Link></li>
        <li className={loc.pathname === "/about" ? "active" : ""}><Link to="/about">About</Link></li>
        <li className={loc.pathname === "/contact" ? "active" : ""}><Link to="/contact">Contact</Link></li>

        {!user ? (
          <li className={loc.pathname === "/login" ? "active" : ""}><Link to="/login">Login</Link></li>
        ) : (
          <>
            <li><Link to="/dashboard">{user.role === "company" ? "Company" : "Freelancer"} Dashboard</Link></li>
            <li><Link to="/profile">Profile</Link></li>
            <li><Link to="/chat">Chat</Link></li>
            <li><Link to="/notifications">Notifications</Link></li>
            <li>
              <button className="btn small neu-element" onClick={cycleColor} title="Change theme color">
                Theme
              </button>
            </li>
            <li>
              <button className="btn small neu-element" onClick={logout}>Logout</button>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
