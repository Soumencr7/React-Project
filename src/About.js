import React, { useState } from "react";
import JobApplication from "./JobApplication";
import "./About.css";
import Connect from "./Connect"; // Keeps its import
import BottomNavbar from "./components/BottomNavbar"; // Keeps its import

function About() {
  const [showForm, setShowForm] = useState(false);
  return (
    <div className="about-page">
      {/* ========================================================= */}
      {/* TOP HEADER BANNER */}
      {/* ========================================================= */}
      <div className="about-banner">
        {/* Left Matratech Logo */}
        <img
          src="/matratechlogo.png"
          alt="Matratech Logo"
          className="about-logo-left"
        />
        {/* Center Title */}
        <h1 className="about-title">ABOUT US</h1>
        {/* Right Mayabious Logo */}
        <a
          href="https://mayabious.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/mayabiouslogo.png"
            alt="Mayabious Logo"
            className="about-logo-right"
          />
        </a>
      </div>

      {/* ========================================================= */}
      {/* OVERVIEW SECTION */}
      {/* ========================================================= */}
      <div className="overview-section-about">
        {/* Left side title */}
        <div className="overview-left">
          <h2 className="overview-heading">OVERVIEW</h2>
          <p className="overview-tagline">A testament to our excellence</p>
        </div>

        {/* Right side content */}
        <div className="overview-right">
          <p>
            Matratech is a future-focused MarTech company, redefining how
            businesses connect with their audiences. By harnessing cutting-edge
            technologies like Augmented Reality (AR), Virtual Reality (VR),
            Mixed Reality (MR), IoT automation, holographs and advanced
            simulations, we craft immersive experiences tailored to engage, and
            inspire stakeholders across industries.
          </p>
          <br />
          <p>
            Innovation lies at the heart of Matratech. Backed by relentless R&D
            and a passion for technological innovation, we design intelligent,
            scalable solutions that empower every touchpoint across business
            channels. In a world that is constantly evolving, we don’t just
            adapt — we lead the change.
          </p>
          <br />
          <p>
            Our team comprises highly skilled professionals with extensive
            expertise across a wide technological spectrum, including but not
            limited to HTML5, PHP, jQuery Mobile, AJAX, MySQL, ASP.NET, Java,
            SQL Server, Unity, and Adobe Flash. We are committed to empowering
            organizations through technology-driven strategies, ensuring
            efficiency, scalability, and innovation at every stage of their
            digital journey.
          </p>
        </div>
      </div>

      {/* ========================================================= */}
      {/* AWARDS SECTION */}
      {/* ========================================================= */}
      <div className="awards-section">
        <h2 className="awards-title">AWARDS & ACHIEVEMENTS</h2>
        <p className="awards-subtitle">A testament to our excellence</p>

        <div className="awards-grid">
          <div className="award-card">
            <img src="/awards1.png" className="award-image" alt="Award 1" />
            <p className="award-caption">Excellence Award 2022</p>
          </div>
          <div className="award-card">
            <img src="/awards2.png" className="award-image" alt="Award 2" />
            <p className="award-caption">Innovation Leadership 2023</p>
          </div>
          <div className="award-card">
            <img src="/awards3.png" className="award-image" alt="Award 3" />
            <p className="award-caption">Top Tech Award</p>
          </div>
          <div className="award-card">
            <img src="/awards4.png" className="award-image" alt="Award 4" />
            <p className="award-caption">Best Creative Studio</p>
          </div>
          <div className="award-card">
            <img src="/awards5.png" className="award-image" alt="Award 5" />
            <p className="award-caption">Global Design Honour</p>
          </div>
          <div className="award-card">
            <img src="/awards6.png" className="award-image" alt="Award 6" />
            <p className="award-caption">Digital Innovation Award</p>
          </div>
          <div className="award-card">
            <img src="/awards7.png" className="award-image" alt="Award 7" />
            <p className="award-caption">Technology Pioneer</p>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* CAREER SECTION */}
      {/* ========================================================= */}
      <div className="career-block">
        <div className="career-top">
          <div className="career-left">
            <h2 className="career-title">CAREER</h2>
            <p className="career-sub">Join the pioneers</p>
          </div>
          <div className="career-right">
            <p>
              We are a dynamic team of passionate professionals driven by a
              commitment to excellence and an eye for exceptional design. We're
              looking for like-minded individuals to join us on this exciting
              journey of creativity and innovation. If you're ready to take on
              the challenge and make an impact, send your resume to{" "}
              <a href="mailto:hr@mayabious.com">hr@mayabious.com</a> and become
              a part of our team. Let’s create something extraordinary together!
            </p>
          </div>
        </div>

        <div className="career-image-box">
          <img src="/carrer.jpg" alt="Career" />
        </div>

        {/* Let's Apply Button */}
        {!showForm && (
          <div className="career-apply-btn">
            <button
              onClick={() => {
                setShowForm(true);
                setTimeout(() => {
                  const formSection = document.getElementById("jobForm");
                  if (formSection)
                    formSection.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }}
            >
              Let’s Apply ›
            </button>
          </div>
        )}

        {/* Job Application Form */}
        {showForm && (
          <div id="jobForm">
            <JobApplication onSubmit={() => setShowForm(false)} />
          </div>
        )}
      </div>
      {/* ========================================================= */}
      {/* CONNECT SECTION */}
      {/* ========================================================= */}
      <Connect />

      {/* Bottom navigation bar */}
      <BottomNavbar />
    </div>
  );
}

export default About;
