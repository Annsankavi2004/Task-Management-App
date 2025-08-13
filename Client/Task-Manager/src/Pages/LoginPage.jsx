import React from "react";
import "../styles/Auth.css";
import logo1 from "../assets/logo1.png";
import logo2 from "../assets/logo2.png";

export default function LoginPage() {
  return (
    <div className="auth-container">
      <div className="auth-left">
        <div className="logo-container">
          <img src={logo1} alt="Logo 1" className="auth-logo" />
          <img src={logo2} alt="Logo 2" className="auth-logo" />
        </div>
      </div>

      <div className="auth-right">
        <h1>LOGIN</h1>
        <p className="subtitle">Sign in to continue</p>

        <form className="auth-form">
          <label>Email</label>
          <input type="email" placeholder="Enter your email" />

          <label>Password</label>
          <input type="password" placeholder="Enter your password" />

          <button type="submit" className="login-btn">Login</button>
        </form>

        <p className="forgot-password">Forgot Password? <a href="#">Click here</a></p>
      </div>
    </div>
  );
}
