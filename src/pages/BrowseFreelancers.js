import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FreelancerCard from "../components/FreelancerCard";
import Modal from "../components/Modal";
import { storage } from "../utils/storage";
import usersData from "../data/users.json";

const BrowseFreelancers = () => {
  // Load demo freelancers from users.json (filter role freelancer)
  const demo = (usersData.users || []).filter(u => u.role === "freelancer");
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState(null);
  const [user, setUser] = useState(storage.get("skillx_user", null));

  useEffect(() => {
    setUser(storage.get("skillx_user", null));
  }, []);

  function openProfile(f) {
    setSelected(f);
  }

  function closeModal() {
    setSelected(null);
  }

  function applyToProject(freelancer) {
    // demo: freelancer applies to a sample project
    const user = storage.get("skillx_user", null);
    if (!user || user.role !== "freelancer") {
      return alert("Please sign in as a freelancer to apply.");
    }
    const apps = storage.get("skillx_applications", []);
    const app = {
      id: Date.now().toString(),
      freelancer: freelancer.name,
      by: user.name,
      title: `Application by ${user.name} to ${freelancer.name}`,
      createdAt: new Date().toISOString()
    };
    apps.unshift(app);
    storage.set("skillx_applications", apps);
    alert("Application saved (demo).");
  }

  function viewCompanyDetails() {
    // For companies: show a short demo that they can see freelancer portfolio and contact info
    alert("Company can view expanded portfolio, contact details, and invite to interview (demo).");
  }

  const filtered = demo.filter(f =>
    f.name.toLowerCase().includes(q.toLowerCase()) ||
    (f.skill || "").toLowerCase().includes(q.toLowerCase()) ||
    (f.bio || "").toLowerCase().includes(q.toLowerCase())
  );

  return (
    <>
      <Navbar />
      <main className="page">
        <section className="browse-hero neu-surface">
          <h2>Explore Freelancers</h2>
          <p>Filter demo freelancers and open a floating profile card for more details.</p>

          <div className="filter-row">
            <input className="search neu-element" placeholder="Search by name, skill or bio" value={q} onChange={e => setQ(e.target.value)} />
            <button className="btn primary neu-element" onClick={() => setQ("")}>Clear</button>
          </div>
        </section>

        <section className="grid-grid">
          {filtered.map((f, i) => (
            <FreelancerCard key={i} freelancer={f} onView={openProfile} />
          ))}
        </section>

        <Modal open={!!selected} onClose={closeModal}>
          {selected && (
            <div className="profile-modal">
              <div className="modal-left">
                <img src={selected.avatar} alt={selected.name} style={{ width: 140, height: 140, borderRadius: 12 }} />
                <h3>{selected.name}</h3>
                <p className="muted">{selected.country}</p>
                <p><strong>Skills:</strong> {selected.portfolio?.join(", ") || "—"}</p>
                <p><strong>Bio:</strong> {selected.bio || "No bio."}</p>
                <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                  {user?.role === "freelancer" ? (
                    <button className="btn primary neu-element" onClick={() => applyToProject(selected)}>Apply (demo)</button>
                  ) : (
                    <>
                      <button className="btn neu-element" onClick={viewCompanyDetails}>View Full Details</button>
                      <button className="btn primary neu-element" onClick={() => alert("Invite sent (demo)")}>Invite For Matchmaking</button>
                    </>
                  )}
                </div>
              </div>

              <div className="modal-right">
                <h4>Portfolio</h4>
                <ul>
                  {(selected.portfolio || []).map((p, idx) => <li key={idx}>{p}</li>)}
                </ul>

                <h4 style={{ marginTop: 14 }}>Recent activity</h4>
                <p className="muted">No activity (demo).</p>
              </div>
            </div>
          )}
        </Modal>

      </main>
      <Footer />
    </>
  );
};

export default BrowseFreelancers;
