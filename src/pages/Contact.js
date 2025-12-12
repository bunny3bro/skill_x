import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { storage } from "../utils/storage";

const Contact = () => {
  const [form, setForm] = useState({ name:"", email:"", message:"" });
  const [sent, setSent] = useState(false);

  function update(k,v){ setForm(prev=>({...prev,[k]:v})); }
  function submit(e){ e.preventDefault();
    const q = storage.get("skillx_messages", []);
    q.unshift({...form, time: new Date().toISOString()});
    storage.set("skillx_messages", q);
    setSent(true); setForm({ name:"", email:"", message:"" });
    setTimeout(()=>setSent(false), 2500);
  }

  return (
    <>
      <Navbar />
      <main className="page">
        <section className="contact-hero neu-surface">
          <h2>Contact</h2>
          <form className="contact-form" onSubmit={submit}>
            <input placeholder="Your name" value={form.name} onChange={e=>update("name", e.target.value)} required />
            <input placeholder="Email" value={form.email} onChange={e=>update("email", e.target.value)} required />
            <textarea placeholder="Message" rows={6} value={form.message} onChange={e=>update("message", e.target.value)} required />
            <div style={{display:"flex", gap:12}}>
              <button className="btn primary neu-element" type="submit">Send</button>
              {sent && <div className="sent-badge neu-element">Saved (demo)</div>}
            </div>
          </form>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Contact;
