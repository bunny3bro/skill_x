import React from "react";
import { Link } from "react-router-dom";

const Hero = () => (
  <header className="hero neu-surface">
    <div className="hero-left">
      <h1 className="hero-title">Skill-X — connect with world-class freelancers</h1>
      <p className="hero-desc">Fast matching, neat profiles, demo-ready frontend (no backend).</p>
      <div className="hero-ctas">
        <Link to="/browse"><button className="btn primary neu-element">Browse Talent</button></Link>
        <Link to="/login"><button className="btn ghost neu-element">Sign in (Demo)</button></Link>
      </div>
    </div>

    <div className="hero-right">
      <div className="illustration neu-element">
        <img src="https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=900&q=80" alt="team"/>
      </div>
    </div>
  </header>
);

export default Hero;