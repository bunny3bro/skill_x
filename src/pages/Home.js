import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <>
      <Navbar />
      <main className="page">
        <Hero />
        <section className="how-section neu-surface">
          <h2>How Skill-X works</h2>
          <div className="how-grid">
            <div className="how-card neu-element">
              <h4>Post a brief</h4>
              <p>Describe your project quickly and clearly.</p>
            </div>
            <div className="how-card neu-element">
              <h4>Get matches</h4>
              <p>Discover freelancers across time zones (demo).</p>
            </div>
            <div className="how-card neu-element">
              <h4>Collaborate</h4>
              <p>Chat, apply, and review — everything stored locally for demo purposes.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Home;
