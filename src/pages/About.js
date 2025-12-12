import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const About = () => {
  return (
    <>
      <Navbar />
      <div className="page fade-in">

        <div className="neu-surface" style={{ padding: "24px" }}>
          <h2>About Skill X</h2>

          <p className="muted">
            Skill X is a next-generation global freelancing platform designed to
            bridge the gap between **companies looking for specialized digital talent**
            and **freelancers seeking borderless career opportunities**.
          </p>

          <p>
            We focus on two pillars — <b>trust</b> and <b>efficiency</b>.  
            With AI-powered tools, real-time communication, and an elegant user interface,
            Skill X simplifies hiring and enables freelancers to work with businesses
            worldwide without unnecessary friction.
          </p>

          <h3>🌍 Why Skill X?</h3>
          <ul>
            <li>Operates across <b>80+ countries</b> with diverse global talent.</li>
            <li>Smart AI-driven matching for **faster and accurate hiring**.</li>
            <li>Built-in chat, proposals, reviews, and project tracking.</li>
            <li>Security-first platform with profile verification & ratings.</li>
            <li>Modern UI designed for simplicity and productivity.</li>
          </ul>
        </div>

        <br/>

        <h3 style={{ textAlign: "center" }}>Our Mission</h3>

        <div className="how-grid">
          <div className="how-card">
            <h3>🚀 Empower Freelancers</h3>
            <p>
              Helping talented individuals build a digital career, grow global portfolios,
              and access high-value international clients.
            </p>
          </div>

          <div className="how-card">
            <h3>🏢 Enable Businesses</h3>
            <p>
              Providing companies instant access to verified specialists in tech,
              design, marketing, AI, consulting, and more.
            </p>
          </div>

          <div className="how-card">
            <h3>🤝 Build a Trusted Marketplace</h3>
            <p>
              Transparency, communication, and quality are at the core of every interaction on Skill X.
            </p>
          </div>
        </div>

      </div>
      <Footer />
    </>
  );
};

export default About;
