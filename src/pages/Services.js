import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Services = () => {
  return (
    <>
      <Navbar />
      <div className="page fade-in">

        <h2>Our Services</h2>

        <div className="how-grid">

          {/* FREELANCER SERVICES */}
          <div className="how-card">
            <h3>👨‍💻 Services for Freelancers</h3>
            <ul>
              <li><b>Global Portfolio Builder</b> – Create a polished professional profile.</li>
              <li><b>AI Skill Recommendations</b> – Get suggestions to improve your profile ranking.</li>
              <li><b>Application Tracking</b> – Track proposals, messages, and client responses.</li>
              <li><b>Job Feed</b> – Personalized projects updated in real-time.</li>
              <li><b>Color Theme Personalization</b> – Choose profile colors for branding.</li>
              <li><b>Chat With Clients</b> – Real-time messaging via WebSocket UI.</li>
              <li><b>Project Showcase</b> – Upload portfolio projects and media.</li>
            </ul>
          </div>

          {/* COMPANY SERVICES */}
          <div className="how-card">
            <h3>🏢 Services for Companies</h3>
            <ul>
              <li><b>Advanced Talent Search</b> – Sort freelancers by skill, rate, country & rating.</li>
              <li><b>Freelancer Deep View</b> – Open detailed modal with projects, skills & ratings.</li>
              <li><b>Project Posting Tools</b> – Create job listings and view applicants instantly.</li>
              <li><b>Shortlisting & Messaging</b> – Contact talent directly from dashboard.</li>
              <li><b>AI Match Engine</b> – Automatically suggests the best talent for the job.</li>
              <li><b>Company Dashboard</b> – Analytics for hiring and posted jobs.</li>
            </ul>
          </div>

          {/* PLATFORM FEATURES */}
          <div className="how-card">
            <h3>🛠 Platform Features</h3>
            <ul>
              <li><b>Notifications Center</b> – Project updates, new messages, job alerts.</li>
              <li><b>Real-Time Chat</b> – Smooth WebSocket messaging interface.</li>
              <li><b>Profile Editor</b> – Upload avatar, edit info, change theme colors.</li>
              <li><b>Neumorphic UI Design</b> – Soft, modern, aesthetic interface.</li>
              <li><b>Security & Verification</b> – Email + identity verification system.</li>
            </ul>
          </div>

        </div>

      </div>
      <Footer />
    </>
  );
};

export default Services;
