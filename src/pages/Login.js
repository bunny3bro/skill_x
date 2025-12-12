import React, { useState } from "react";
import users from "../data/users.json";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("freelancer");
  const [isSignup, setIsSignup] = useState(false);
  const [message, setMessage] = useState("");

  // Load localStorage users
  const localUsers = JSON.parse(localStorage.getItem("extraUsers")) || [];

  // Combined users (JSON + created users)
  const allUsers = [...users.users, ...localUsers];

  // ------------------------------
  // LOGIN LOGIC
  // ------------------------------
  const handleLogin = () => {
    const user = allUsers.find(
      (u) => u.email === email && u.password === password && u.role === role
    );

    if (!user) {
      setMessage("❌ Invalid credentials or role");
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));
    setMessage("✔ Login successful! Redirecting...");

    setTimeout(() => {
      if (user.role === "company") {
        window.location.href = "/company-dashboard";
      } else {
        window.location.href = "/freelancer-dashboard";
      }
    }, 900);
  };

  // ------------------------------
  // SIGNUP LOGIC
  // ------------------------------
  const handleSignup = () => {
    // Check existing email in both JSON + local create list
    const exists = allUsers.some((u) => u.email === email);

    if (exists) {
      setMessage("⚠ Email already exists!");
      return;
    }

    // Build new user object
    const newUser = {
      id: Date.now(), // unique ID
      role,
      name: email.split("@")[0], // simple username from email
      email,
      password,
      avatar: `https://i.pravatar.cc/120?u=${email}`, // auto avatar
      portfolio: [],
      bio: "",
    };

    // Add to localStorage
    const updatedUsers = [...localUsers, newUser];
    localStorage.setItem("extraUsers", JSON.stringify(updatedUsers));

    setMessage("✔ Account created! You can login now.");
    setIsSignup(false);

    // Clear fields
    setEmail("");
    setPassword("");
  };

  return (
    <>
      {/* Your CSS remains unchanged */}
      <style>{`
        .login-wrapper {
          height: 100vh;
          width: 100%;
          background: linear-gradient(135deg, #0f0c29, #302b63, #24243e);
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .login-card {
          width: 380px;
          padding: 40px;
          background: rgba(255, 255, 255, 0.08);
          border-radius: 18px;
          text-align: center;
          backdrop-filter: blur(10px);
          animation: fadeIn 0.8s ease-in-out;
          box-shadow: 0 0 20px rgba(0,255,255,0.3);
        }

        input, select {
          width: 100%;
          padding: 12px;
          margin: 10px 0;
          color: white;
          background: rgba(255,255,255,0.15);
          border-radius: 10px;
          border: none;
          outline: none;
        }

        .login-btn {
          width: 100%;
          padding: 12px;
          margin-top: 20px;
          background: #00eaff;
          color: white;
          border-radius: 10px;
          border: none;
          font-size: 16px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .login-btn:hover {
          background: #00b5cc;
          transform: scale(1.05);
        }

        .message {
          margin-top: 10px;
          color: #ffea00;
        }

        .footer-text {
          color: white;
          font-size: 14px;
          margin-top: 15px;
        }

        .footer-text span {
          cursor: pointer;
          color: #00eaff;
          transition: all 0.3s ease;
        }

        .footer-text span:hover {
          color: #00b5cc;
          text-decoration: underline;
        }

        .title, .subtitle {
          color: white;
        }
select option {
  background-color: #ffffffff;  /* dropdown background */
  color: black;               /* text color inside <option> */
  padding: 10px;
}

      `}</style>

      <div className="login-wrapper">
        <div className="login-card">
          <h2 className="title">{isSignup ? "Create Account ✨" : "Welcome Back 👋"}</h2>
          <p className="subtitle">
            {isSignup ? "Register to get started" : "Login to continue"}
          </p>

          <select  value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="freelancer">Freelancer</option>
            <option value="company">Company</option>
          </select>

          <input 
            type="email" 
            placeholder="Email Address" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="login-btn" onClick={isSignup ? handleSignup : handleLogin}>
            {isSignup ? "Create Account" : "Login"}
          </button>

          <p className="message">{message}</p>

          <p className="footer-text">
            {isSignup ? (
              <>Already have an account? <span onClick={() => setIsSignup(false)}>Login</span></>
            ) : (
              <>Don't have an account? <span onClick={() => setIsSignup(true)}>Create Now</span></>
            )}
          </p>
        </div>
      </div>
    </>
  );
}
