import { useState } from "react";
import BottomNavbar from "./components/BottomNavbar";
import "./Portfolio.css";
import Connect from "./Connect";

function Portfolio() {
  const [activePortfolio, setActivePortfolio] = useState("websites");
  const [expanded, setExpanded] = useState(null);
  const [activeVR, setActiveVR] = useState(null);

  const websitesData = [
    {
      img: "/palm.jpg",
      title: "Palm Olympia",
      short:
        "Palm Olympia Phase is a new launch project in Greater Noida West.",
      full: "Palm Olympia Phase is a new launch project in Greater Noida West. The exemplary structure of the residential project is adjacent to the Taj Expressway. Thus, it admires easy connectivity with an impeccable lifestyle.",
      link: "https://plam.matratech.in/",
    },
    {
      img: "/media.jpg",
      title: "Media Skills Lab",
      short:
        "A well-crafted platform with bold visuals and intuitive navigation.",
      full: "A well-crafted platform with bold visuals and intuitive navigation, designed for professionals seeking courses.",
      link: "https://media-skill-lab.matratech.in/",
    },
    {
      img: "/royal.jpg",
      title: "Royal Palms",
      short: "A premium real estate platform offering immersive visuals.",
      full: "A premium real estate platform offering immersive visuals and seamless user interactions.",
      link: "https://media-skill-lab.matratech.in/",
    },
    {
      img: "/allabout.jpg",
      title: "Allabout Architecture",
      short: "A sophisticated architecture website .",
      full: "A sophisticated architecture website with interactive project showcases and elegant design.",
      link: "https://www.allaboutarchitecture.in/",
    },
    {
      img: "/maurya.jpg",
      title: "Maurya Homes",
      short:
        "A professional website highlighting well-structured property details and easy",
      full: "A professional website highlighting well-structured property details and easy navigation.",
      link: "https://mauryahomes.in/",
    },
    {
      img: "/mayabious.jpg",
      title: "Mayabious Art",
      short: "A portfolio website for an AdTech MarTech company, focusing",
      full: "A portfolio website for an AdTech MarTech company, focusing on creative solutions with engaging layouts and smooth animations.",
      link: "https://mayabious.com/",
    },
    {
      img: "/sandesh.jpg",
      title: "Sandesh",
      short: "Smooth and modern website with a color scheme inspired",
      full: "Smooth and modern website with a color scheme inspired by the brand's logo, with animations creating a dynamic browsing experience.",
      link: "https://sandesh.matratech.in/",
    },
    {
      img: "/excentia.jpg",
      title: "Excentia Infra",
      short:
        "A responsive, minimalistic website with smooth scrolling and enhanced",
      full: "A responsive, minimalistic website with smooth scrolling and enhanced user experience using GSAP animations.",
      link: "https://excentia-infra.matratech.in/",
    },
    {
      img: "/salient.png",
      title: "Salient Design Studio",
      short:
        "A refined architecture website with elegant designs and innovative",
      full: "A refined architecture website with elegant designs and innovative project showcase.",
      link: "https://www.salientdesignstudio.com/",
    },
    {
      img: "/bhawani.png",
      title: "Bhawani Courtyard",
      short: "A real estate website featuring detailed visuals and an",
      full: "A real estate website featuring detailed visuals and an organized interface.",
      link: "http://mayabious.org/demo/website/Bhawani-Courtyard/v1/",
    },
    {
      img: "/begraj.png",
      title: "Begraj Prakriti",
      short: "A project website designed with clean layouts, smooth scrolling,",
      full: "A project website designed with clean layouts, smooth scrolling, and brand-aligned visuals.",
      link: "https://begraj-prakriti.matratech.in/",
    },
  ];

  const vrData = [
    {
      img: "/utpala.jpg",
      title: "Utpala",
      link: "https://mayabiousinfotech.com/demo/vr/Ambuja_Utpala/",
    },
    {
      img: "/greenfield.jpg",
      title: "Green Field City",
      link: "https://mayabiousinfotech.com/demo/vr/GreenFieldcity_CU_DECEMBER24/",
    },
    {
      img: "/royalganges.jpg",
      title: "The Royal Ganges",
      link: "https://mayabiousinfotech.com/demo/vr/TheRoyalGanges/",
    },
    {
      img: "/optima.jpg",
      title: "Optima",
      link: "https://mayabiousinfotech.com/demo/vr/Optima/v2/",
    },
    {
      img: "/cesc.jpg",
      title: "CESC Cossipur",
      link: "https://mayabiousinfotech.com/demo/vr/CESC_COSSIPUR/",
    },
    {
      img: "/palladina.jpg",
      title: "Palladina",
      link: "https://mayabiousinfotech.com/demo/vr/Palladina/",
    },
    {
      img: "/presentation.jpg",
      title: "3D Presentation",
      link: "https://mayabiousinfotech.com/demo/vr/Presentation_PRJCT/",
    },
  ];

  const arData = [
    {
      title: "Augmented Reality For Product Launch",
      link: "https://www.youtube.com/watch?v=il0xbnSjhbk",
      embed: "https://www.youtube.com/embed/il0xbnSjhbk",
    },
    {
      title: "3D Virtual World",
      link: "https://www.youtube.com/watch?v=tFeOTwnPjdc",
      embed: "https://www.youtube.com/embed/tFeOTwnPjdc",
    },
    {
      title: "VVOM",
      link: "https://www.youtube.com/watch?v=13eKT5YbPXU",
      embed: "https://www.youtube.com/embed/13eKT5YbPXU",
    },
    {
      title: "Metaverse",
      link: "https://www.youtube.com/watch?v=G1Or1-zYXXU",
      embed: "https://www.youtube.com/embed/G1Or1-zYXXU",
    },
  ];

  const appsData = [
    {
      img: "/appsapps.png",
      title: "The Kingstown Heights",
      short:
        "Kingstown Heights where every moment exudes the grandeur of a 5-star living.",
      full: "Kingstown Heights where every moment exudes the grandeur of a 5-star living. Nestled in the most premium location of Dwarka, this project offers an unmatched lifestyle with bespoke amenities.",
      link: "https://thekingstownheights.navrajindia.com/",
    },
  ];

  return (
    <div className="services-page">
      {/* ===== PORTFOLIO BANNER ===== */}
      <div className="services-banner">
        <img
          src="/matratechlogo.png"
          className="services-logo-left"
          alt="MatraTech"
        />

        <h1 className="services-title">PORTFOLIO</h1>

        <a
          href="https://mayabious.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/mayabiouslogo.png"
            className="services-logo-right"
            alt="Mayabious"
          />
        </a>
      </div>

      {/* ===== PORTFOLIO TABS (UNCHANGED) ===== */}
      <div className="portfolio-container">
        <div
          className={`portfolio-item ${
            activePortfolio === "websites" ? "active" : ""
          }`}
          onClick={() => setActivePortfolio("websites")}
        >
          Websites
        </div>

        <div
          className={`portfolio-item ${
            activePortfolio === "vr" ? "active" : ""
          }`}
          onClick={() => setActivePortfolio("vr")}
        >
          Virtual Reality
        </div>

        <div
          className={`portfolio-item ${
            activePortfolio === "ar" ? "active" : ""
          }`}
          onClick={() => setActivePortfolio("ar")}
        >
          Augmented Reality
        </div>

        <div
          className={`portfolio-item ${
            activePortfolio === "apps" ? "active" : ""
          }`}
          onClick={() => setActivePortfolio("apps")}
        >
          Apps
        </div>
      </div>

      {/* ===== WEBSITES CONTENT ===== */}
      {activePortfolio === "websites" && (
        <div className="portfolio-grid">
          {websitesData.map((item, index) => (
            <div className="portfolio-card" key={index}>
              <a href={item.link} target="_blank" rel="noreferrer">
                <img src={item.img} alt={item.title} />
              </a>

              <h3>{item.title}</h3>

              <p>
                {expanded === index ? item.full : item.short}
                <span
                  className="read-toggle"
                  onClick={() => setExpanded(expanded === index ? null : index)}
                >
                  {expanded === index ? " Read Less" : " Read More"}
                </span>
              </p>

              <a
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="visit-link"
              >
                Visit Now
              </a>
            </div>
          ))}
        </div>
      )}

      {/* ===== virtual reality part ===== */}
      {activePortfolio === "vr" && (
        <>
          <div className="vr-grid">
            {vrData.map((item, index) => (
              <div
                className="vr-card"
                key={index}
                onClick={() => setActiveVR(item)}
              >
                {/* iframe preview */}
                <div className="vr-iframe-wrapper">
                  <iframe src={item.link} title={item.title} loading="lazy" />
                </div>

                {/* overlay */}
                <div className="vr-overlay">
                  <h3>{item.title}</h3>

                  <span
                    className="best-view-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveVR(item);
                    }}
                  >
                    Best View
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* FULL SCREEN VIEW */}
          {activeVR && (
            <div className="vr-modal">
              <span className="vr-close" onClick={() => setActiveVR(null)}>
                ✕
              </span>

              <iframe
                src={activeVR.link}
                title={activeVR.title}
                allowFullScreen
              />
            </div>
          )}
        </>
      )}

      {/* ===== Augmented reality part ===== */}

      {activePortfolio === "ar" && (
        <div className="ar-grid">
          {arData.map((item, index) => (
            <div className="ar-card" key={index}>
              {/* Video preview */}
              <div className="ar-iframe-wrapper">
                <iframe
                  src={item.embed}
                  title={item.title}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              {/* Text */}
              <h3>{item.title}</h3>

              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="ar-visit-link"
              >
                Visit Now
              </a>
            </div>
          ))}
        </div>
      )}

      {/* ===== Apps part ===== */}
      {activePortfolio === "apps" && (
        <div className="portfolio-grid">
          {appsData.map((item, index) => (
            <div className="portfolio-card" key={index}>
              <a href={item.link} target="_blank" rel="noreferrer">
                <img src={item.img} alt={item.title} />
              </a>

              <h3>{item.title}</h3>

              <p>
                {expanded === index ? item.full : item.short}
                <span
                  className="read-toggle"
                  onClick={() => setExpanded(expanded === index ? null : index)}
                >
                  {expanded === index ? " Read Less" : " Read More"}
                </span>
              </p>

              <a
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="visit-link"
              >
                Visit Now
              </a>
            </div>
          ))}
        </div>
      )}

      <BottomNavbar />
      <Connect />
    </div>
  );
}

export default Portfolio;
