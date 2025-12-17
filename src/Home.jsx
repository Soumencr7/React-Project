// src/Home.jsx

import React from "react";
import "./Home.css"; // Import the new Home styles
import Slider from "./Slider"; // Keeps its import
import ServicesAnimated from "./ServicesAnimated"; // Keeps its import
import Connect from "./Connect"; // Keeps its import
import BottomNavbar from "./components/BottomNavbar"; // Keeps its import

// List of client logo file names (assumed to be in the public folder)
const clientLogos = [
  "Unitech.png",
  "tata.png",
  "tatahousing.png",
  "jusko.png",
  "sapoorji.png",
  "Manyavar.png",
  "AdityaBirla.png",
  "Shiram.png",
  "ongc.png",
  "prestigegroup.png",
];

// List of project images
const projects = [
  { name: "Salient Design Studio", img: "/Salient Design Studio.jpg" },
  { name: "Sandesh", img: "/Sandesh.jpg" },
  { name: "Maurya Homes", img: "/Maurya Homes.jpg" },
];

// Awards
const awards = [
  {
    img: "/1stimage.png",
    description:
      "Mayabious was conferred a National Award for ‘Best Communication Campaign (External Publics)’ by Public Relations Society of India for their Green Cloud Project.",
  },
  {
    img: "/2ndimage.png",
    description:
      "The Sylvan Ply film was also nominated for The Animation Society of India TASI Viewers Choice Awards India 2014.",
  },
  {
    img: "/3rdimage.png",
    description:
      "Mayabious was conferred National PRSI Award 2013 for Best Communication Campaign English and National PRSI Award 2014 for Corporate Website and Corporate Film English.",
  },
  {
    img: "/4thimage.png",
    description:
      "CII Design Excellence Award for Mayabious ARt for 'Tablarm Rhythm of the Universe'.",
  },
];

function Home() {
  return (
    <>
      {/* ========================================================= */}
      {/* HEADER SECTION */}
      {/* ========================================================= */}
      <header className="main-header">
        {/* Background Slider */}
        <Slider />

        {/* Left top logo */}
        <div className="logo-left">
          <img src="/matratechlogo.png" alt="Matratech Logo" />
        </div>

        {/* Right top logo */}
        <div className="logo-right">
          <a
            href="https://mayabious.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="/mayabiouslogo.png" alt="Mayabious Logo" />
          </a>
        </div>

        {/* Bottom navigation bar */}
        <BottomNavbar />
      </header>

      {/* ========================================================= */}
      {/* HERO SECTION */}
      {/* ========================================================= */}
      <h2 className="hero-line">
        <span className="left">We are a modern</span>
        <span className="pill">Mar-tech</span>
        <span className="right">
          and Ad-tech design studio for with new-age solutions
        </span>
      </h2>

      {/* ========================================================= */}
      {/* SECOND PAGE IMAGE SECTION */}
      {/* ========================================================= */}
      <div className="secendpage-section">
        <div className="secendpage-box">
          <img
            src="/overview.png"
            alt="secendpage"
            className="secendpage-img"
          />
        </div>
      </div>

      {/* ========================================================= */}
      {/* OVERVIEW SECTION */}
      {/* ========================================================= */}
      <div className="overview-section">
        <h1 className="overview-title">OVERVIEW</h1>
        <p className="overview-subtitle">Catapulting growth with technology</p>
        <p className="overview-text">
          At Matra Tech, we don’t just follow digital trends, we curate them and
          we create them. We are a powerhouse of innovation, bringing together
          technology and marketing and turning them into an immersive experience
          for our clients. By harnessing the power of AI, AR, VR, XR, and IoT,
          we make strategies that don’t just stand out but create a lasting
          impression.
          <br />
          <br />
          From digital landscapes to hyper-personalized brand interactions, we
          empower businesses to break boundaries, increase their impact, and
          stay ahead of the curve.
          <br />
          <br />
          Welcome to the future of new-age marketing. Welcome to Matra Tech.
        </p>
        <button className="subtle-outline-btn">
          <span className="btn-text">Learn More</span>
          <span className="btn-arrow">&gt;</span>
        </button>
      </div>

      {/* ========================================================= */}
      {/* CLIENTS SECTION */}
      {/* ========================================================= */}
      <div className="client-section">
        <h2 className="client-title">CLIENTS</h2>
        <div className="client-grid">
          {clientLogos.map((logo, index) => (
            <div key={index} className="client-card">
              <img
                src={`/${logo}`}
                alt={logo.replace(".png", "")}
                className="client-logo"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src =
                    "https://placehold.co/150x50/333/fff?text=LOGO";
                  e.target.style.padding = "10px";
                }}
              />
            </div>
          ))}
        </div>
        <button className="subtle-outline-btn more-clients-btn">
          <span className="btn-text">More Clients</span>
          <span className="btn-arrow">&gt;</span>
        </button>
      </div>

      {/* ========================================================= */}
      {/* SERVICES SECTION */}
      {/* ========================================================= */}
      <ServicesAnimated />

      {/* ========================================================= */}
      {/* PROJECTS SECTION */}
      {/* ========================================================= */}
      <div className="projects-section">
        <h2 className="projects-title">PROJECTS</h2>
        <p className="projects-subtitle">
          Delivering milestones with precision
        </p>
        <div className="projects-list">
          {projects.map((project) => (
            <div className="project-card" key={project.name}>
              <div className="project-img-container">
                <img
                  src={project.img}
                  alt={project.name}
                  className="project-img"
                />
              </div>
              <div className="project-name">{project.name}</div>
            </div>
          ))}
        </div>
        <button className="subtle-outline-btn more-projects-btn">
          <span className="btn-text">More Projects</span>
          <span className="btn-arrow">&gt;</span>
        </button>
      </div>

      {/* ========================================================= */}
      {/* AWARDS SECTION */}
      {/* ========================================================= */}
      <div className="awards-section">
        <h2 className="awards-title">AWARDS & ACHIEVEMENTS</h2>
        <p className="awards-subtitle">A testament to our excellence</p>
        <div className="awards-slider">
          <div className="awards-track">
            {awards.concat(awards).map((award, index) => (
              <div className="award-card" key={index}>
                <div className="award-img-box">
                  <img src={award.img} alt="Award" className="award-img" />
                </div>
                <p className="award-desc">{award.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* CONNECT SECTION */}
      {/* ========================================================= */}
      <Connect />
    </>
  );
}

export default Home;
