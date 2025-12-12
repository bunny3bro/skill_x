import React from "react";

const Footer = () => {
  return (
    <footer className="footer neu-surface">
      <center>
      <div>
        <div className="logo small neu-element">Skill-X</div>
        <small>© {new Date().getFullYear()} Skill-X — Let's Find the X Fatcor hidden in the society.</small>
      </div>

      <div className="links">
        <a href="#privacy">Privacy</a>
        <a href="#terms">Terms</a>
      </div>
      </center>
    </footer>
  );
};

export default Footer;
