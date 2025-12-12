import React, { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { storage } from "../utils/storage";

const ChatMock = () => {
  const user = storage.get("skillx_user", null);
  const [msgs, setMsgs] = useState(storage.get("skillx_chat", []));
  const [text, setText] = useState("");
  const boxRef = useRef(null);

  useEffect(()=> {
    // scroll to bottom
    if(boxRef.current) boxRef.current.scrollTop = boxRef.current.scrollHeight;
  }, [msgs]);

  function send() {
    if (!text.trim()) return;
    const m = { id: Date.now().toString(), from: user?.name || "You", text, time: new Date().toISOString() };
    const all = [...msgs, m];
    storage.set("skillx_chat", all);
    setMsgs(all);
    setText("");

    // auto reply
    setTimeout(()=> {
      const reply = { id: (Date.now()+1).toString(), from: "SkillX Bot", text: `Auto-reply: received "${m.text}"`, time: new Date().toISOString() };
      const all2 = [...storage.get("skillx_chat",[]), reply];
      storage.set("skillx_chat", all2);
      setMsgs(all2);
    }, 800 + Math.random()*900);
  }

  function clearChat() { storage.remove("skillx_chat"); setMsgs([]); }

  return (
    <>
      <Navbar />
      <main className="page">
        <section className="chat-page neu-surface">
          <h2>Chat (Mock)</h2>
          <div className="chat-layout">
            <div className="chat-box neu-element" ref={boxRef}>
              {msgs.length === 0 ? <div className="muted">No messages yet</div> : msgs.map(m=>(
                <div key={m.id} className={`chat-msg ${m.from === (user?.name || "You") ? "mine":"other"}`}>
                  <div className="msg-from">{m.from}</div>
                  <div className="msg-text">{m.text}</div>
                  <div className="msg-time">{new Date(m.time).toLocaleTimeString()}</div>
                </div>
              ))}
            </div>

            <div className="chat-controls">
              <textarea value={text} onChange={e=>setText(e.target.value)} rows={4} placeholder="Type a message..." />
              <div style={{display:"flex", gap:8}}>
                <button className="btn primary neu-element" onClick={send}>Send</button>
                <button className="btn neu-element" onClick={clearChat}>Clear</button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default ChatMock;
