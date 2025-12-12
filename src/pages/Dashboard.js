import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { storage } from "../utils/storage";
import CompanyDashboard from "./CompanyDashboard";
import FreelancerDashboard from "./FreelancerDashboard";

const Dashboard = () => {
  const [user, setUser] = useState(storage.get("skillx_user", null));

  useEffect(() => {
    setUser(storage.get("skillx_user", null));
  }, []);

  if (!user) return null;

  return (
    <>
      <Navbar />
      <main className="page">
        <div className="welcome neu-surface">
          <h2>Welcome back, {user.name}</h2>
          <p>Role: <strong>{user.role}</strong></p>
        </div>

        {user.role === "company" ? <CompanyDashboard user={user} /> : <FreelancerDashboard user={user} />}
      </main>
      <Footer />
    </>
  );
};

export default Dashboard;
