import React from "react";
import "./Career.css";

function Career() {
  return (
    <div className="career-page">
      <div className="career-banner">
        <img src="/career.jpg" alt="Career" className="career-image" />
        <div className="career-text">
          <h1>Join Our Team</h1>
          <p>
            We are a dynamic team of passionate professionals driven by a
            commitment to excellence and an eye for exceptional design. We're
            looking for like-minded individuals to join us on this exciting
            journey of creativity and innovation.
          </p>
          <p className="career-mail">
            If you're ready to take on the challenge and make an impact, send
            your resume to <span>hr@mayabious.com</span>
          </p>

          <button className="apply-btn">Let's Apply</button>
        </div>
      </div>
    </div>
  );
}

export default Career;
