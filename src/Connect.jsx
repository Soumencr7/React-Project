import React from "react";
import "./Connect.css";

const Connect = () => {
  return (
    <div className="connect-section">

      {/* TITLE */}
      <h2 className="connect-title">CONNECT WITH US</h2>

      {/* WRAPPER */}
      <div className="connect-container">

        {/* LEFT SIDE */}
        <div className="connect-left">
          <h3 className="connect-question">How can we help you?</h3>
          <img src="/phone.png" alt="Phone" className="connect-img" />
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="connect-form-box">
          <form className="connect-form">

            <input
              type="text"
              className="connect-input"
              placeholder="Name"
            />

            <input
              type="text"
              className="connect-input"
              placeholder="Phone"
            />

            <input
              type="email"
              className="connect-input"
              placeholder="Email"
            />

            <textarea
              className="connect-textarea"
              placeholder="Message"
            ></textarea>

            <button className="connect-submit">Submit</button>
          </form>
        </div>

      </div>

      {/* FOOTER ROW */}
      <div className="connect-bottom">

        {/* LEFT COPYRIGHT */}
        <p className="connect-copy">© 2025 MatraTech. All Rights Reserved.</p>

        {/* RIGHT SOCIAL ICONS (PNG from public folder) */}
        <div className="connect-social">
          <img src="/facebook-logo.png" alt="Facebook" />
          <img src="/instagram.png" alt="Instagram" />
          <img src="/linkedin.png" alt="LinkedIn" />
          <img src="/youtube.png" alt="YouTube" />
        </div>

      </div>

    </div>
  );
};

export default Connect;
