import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { storage } from "../utils/storage";

const ProfileEdit = () => {
  const storedUser = storage.get("skillx_user", null);
  const [user, setUser] = useState(storedUser);
  const [name, setName] = useState(storedUser?.name || "");
  const [bio, setBio] = useState(storedUser?.bio || "");
  const [avatarData, setAvatarData] = useState(storedUser?.avatar || "");
  const [theme, setTheme] = useState(storage.get("skillx_theme", "#6b5cff"));

  useEffect(()=> {
    document.documentElement.style.setProperty("--accent", theme);
  }, [theme]);

  function upload(e) {
    const file = e.target.files[0];
    if (!file) return;
    const r = new FileReader();
    r.onload = () => setAvatarData(r.result);
    r.readAsDataURL(file);
  }

  function saveProfile() {
    const updated = { ...user, name, bio, avatar: avatarData };
    storage.set("skillx_user", updated);
    setUser(updated);
    alert("Profile saved (demo).");
  }

  function changeTheme(color) {
    setTheme(color);
    storage.set("skillx_theme", color);
    document.documentElement.style.setProperty("--accent", color);
    alert("Theme saved (demo)");
  }

  if (!user) return <div style={{padding:20}}>Please login first.</div>;

  return (
    <>
      <Navbar />
      <main className="page">
        <section className="profile-edit neu-surface">
          <h2>Edit Profile</h2>

          <div className="profile-grid">
            <div className="avatar-section neu-element">
              {avatarData ? <img src={avatarData} alt="avatar" style={{width:120,height:120,borderRadius:12}}/> : <div className="avatar-circle large">{(name||"U").split(" ").map(n=>n[0]).slice(0,2).join("")}</div>}
              <input type="file" accept="image/*" onChange={upload} />
            </div>

            <div className="profile-form">
              <input value={name} onChange={e=>setName(e.target.value)} placeholder="Display name" />
              <textarea value={bio} onChange={e=>setBio(e.target.value)} rows={4} placeholder="Short bio"></textarea>
              <div style={{display:"flex",gap:8, marginTop:8}}>
                <button className="btn primary neu-element" onClick={saveProfile}>Save Profile</button>
                <button className="btn neu-element" onClick={()=>{ setName(storedUser.name); setBio(storedUser.bio || ""); setAvatarData(storedUser.avatar || ""); }}>Reset</button>
              </div>

              <div style={{marginTop:12}}>
                <h4>Pick theme color</h4>
                <div style={{display:"flex",gap:8, marginTop:8}}>
                  {["#6b5cff","#ff6b6b","#06b6d4","#f59e0b","#8b5cf6"].map(c=>(
                    <button key={c} className="color-picker neu-element" onClick={()=>changeTheme(c)} style={{background:c, width:44, height:36, borderRadius:8}} />
                  ))}
                </div>
              </div>
            </div>
          </div>

        </section>
      </main>
      <Footer />
    </>
  );
};

export default ProfileEdit;
