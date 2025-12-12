import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { storage } from "../utils/storage";

const Notifications = () => {
  const [notes, setNotes] = useState(storage.get("skillx_notifications", []));

  useEffect(()=> {
    setNotes(storage.get("skillx_notifications", []));
  }, []);

  function clearAll() {
    storage.set("skillx_notifications", []);
    setNotes([]);
  }

  return (
    <>
      <Navbar />
      <main className="page">
        <section className="notifications neu-surface">
          <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
            <h2>Notifications</h2>
            <button className="btn small neu-element" onClick={clearAll}>Clear</button>
          </div>

          {notes.length === 0 ? <p className="muted">No notifications</p> : (
            <ul>
              {notes.map((n,i)=> <li key={i} className="neu-element">{n.title} — {new Date(n.time).toLocaleString()}</li>)}
            </ul>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Notifications;
