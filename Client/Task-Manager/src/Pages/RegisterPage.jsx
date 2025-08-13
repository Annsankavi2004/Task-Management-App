import React, { useState } from "react";
import "../styles/Auth.css";
import logo1 from "../assets/logo1.png";
import logo2 from "../assets/logo2.png";

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    adminCode: ""
  });

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      alert("Please fill in all required fields.");
      return;
    }

    if (form.adminCode.trim()) {
      alert(`Successful as admin ${form.name}`);
    } else {
      alert(`Successful Created ${form.name}`);
    }

    setForm({ name: "", email: "", password: "", adminCode: "" });
  }

  return (
    <div className="auth-container">
      <div className="auth-left center-text">
        <div className="logo-container">
          <img src={logo1} alt="Logo 1" className="auth-logo" />
          <img src={logo2} alt="Logo 2" className="auth-logo" />
        </div>
        <h1>TASK<br/>MANAGEMENT<br/>WEB APP</h1>
      </div>

      <div className="auth-right">
        <h2>Create New Account</h2>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={form.name}
            onChange={set("name")}
          />

          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={set("email")}
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={set("password")}
          />

          <label>Admin Code</label>
          <input
            type="text"
            placeholder="Enter admin code"
            value={form.adminCode}
            onChange={set("adminCode")}
          />

          <button type="submit" className="signup-btn">Sign Up</button>
        </form>

        <p className="switch-auth">
          Already Registered? <a href="/login">Login</a>
        </p>
      </div>
    </div>
  );
}
