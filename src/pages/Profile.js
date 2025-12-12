import React, { useEffect, useState } from "react";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [portfolio, setPortfolio] = useState("");

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("skillx_user"));
    setUser(stored);
    setName(stored.name);
    setPortfolio(stored.portfolio?.join(", "));
  }, []);

  function saveProfile() {
    const updated = {
      ...user,
      name,
      portfolio: portfolio.split(",").map((p) => p.trim()),
    };

    localStorage.setItem("skillx_user", JSON.stringify(updated));
    alert("Profile Saved!");
  }

  if (!user) return null;

  return (
    <div className="panel neu-surface">
      <h2>Edit Profile</h2>

      <input value={name} onChange={(e) => setName(e.target.value)} />

      {user.role === "freelancer" && (
        <textarea
          rows={4}
          value={portfolio}
          onChange={(e) => setPortfolio(e.target.value)}
          placeholder="Skills separated by commas"
        />
      )}

      <button className="btn primary" onClick={saveProfile}>
        Save Changes
      </button>
    </div>
  );
};

export default Profile;
