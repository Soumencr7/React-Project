import { useState } from "react";
import BottomNavbar from "./components/BottomNavbar";
import "./Products.css";
import Connect from "./Connect";

function Products() {
  const [activeTab, setActiveTab] = useState("slice");

  return (
    <div className="services-page">
      {/* Top Banner */}
      <div className="services-banner">
        <img
          src="/matratechlogo.png"
          className="services-logo-left"
          alt="MatraTech"
        />

        <h1 className="services-title">OUR PRODUCTS</h1>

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
      {/* PRODUCT TABS */}
      <div className="products-container">
        <div
          className={`product-item ${activeTab === "slice" ? "active" : ""}`}
          onClick={() => setActiveTab("slice")}
        >
          Slice View
        </div>

        <div
          className={`product-item ${
            activeTab === "holograph" ? "active" : ""
          }`}
          onClick={() => setActiveTab("holograph")}
        >
          Holograph
        </div>

        <div
          className={`product-item ${activeTab === "iot" ? "active" : ""}`}
          onClick={() => setActiveTab("iot")}
        >
          IOT Automation
        </div>

        <div
          className={`product-item ${
            activeTab === "immersive" ? "active" : ""
          }`}
          onClick={() => setActiveTab("immersive")}
        >
          Immersive Simulation
        </div>

        <div
          className={`product-item ${
            activeTab === "management" ? "active" : ""
          }`}
          onClick={() => setActiveTab("management")}
        >
          Management Tool
        </div>
      </div>{" "}
      {/* ✅ CLOSE products-container */}
      {/* ================================================
            CONTENT SWITCHER — SHOW ONLY WHEN CLICKED
      ================================================= */}
      {/* SLICE VIEW (VR IFRAME) */}
      {activeTab === "slice" && (
        <div className="vr-demo-container">
          <iframe
            src="https://mayabiousinfotech.com/demo/vr/GovindNagarMasterVR/"
            title="Govind Nagar VR"
            allowFullScreen
          ></iframe>
        </div>
      )}
      {/* HOLOGRAPH — 2 VIDEOS */}
      {activeTab === "holograph" && (
        <div className="holo-video-row">
          <div className="holo-video-box">
            <iframe
              src="https://www.youtube.com/embed/LYDAcZWNR14"
              title="Holograph Video 1"
              allowFullScreen
            ></iframe>
          </div>

          <div className="holo-video-box">
            <iframe
              src="https://www.youtube.com/embed/MryZs-AODz8"
              title="Holograph Video 2"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
      {/* IOT AUTOMATION — 3 VIDEOS */}
      {activeTab === "iot" && (
        <div className="video-row-3">
          {/* VIDEO 1 */}
          <div className="video-card">
            <iframe
              src="https://www.youtube.com/embed/1PGB64f9gTI"
              title="IOT Video 1"
              allowFullScreen
            ></iframe>
          </div>

          {/* VIDEO 2 */}
          <div className="video-card">
            <iframe
              src="https://www.youtube.com/embed/sbcLEAoJvkk"
              title="IOT Video 2"
              allowFullScreen
            ></iframe>
          </div>

          {/* VIDEO 3 */}
          <div className="video-card">
            <iframe
              src="https://www.youtube.com/embed/FPqnWWqua-Y"
              title="IOT Video 3"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
      {/* IMMERSIVE SIMULATION — 2 VIDEOS */}
      {activeTab === "immersive" && (
        <div className="immersive-video-row">
          <div className="immersive-video-box">
            <iframe
              src="https://www.youtube.com/embed/xR-BDI4521E"
              title="Immersive Simulation Video 1"
              allowFullScreen
            ></iframe>
          </div>

          <div className="immersive-video-box">
            <iframe
              src="https://www.youtube.com/embed/9RN-Ux-P6Lk"
              title="Immersive Simulation Video 2"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
      {/* MANAGEMENT TOOL — SAME SIZE AS IMMERSIVE BOX */}
      {activeTab === "management" && (
        <div className="immersive-video-row">
          {/* CARD 1 */}
          <div className="immersive-video-box management-box">
            <div className="management-image-wrapper">
              <img src="/management1.png" alt="Mokhsh HR Module" />
            </div>

            <h3 className="management-title">Mokhsh- HR Module</h3>

            <button className="management-link">Visit Now</button>
          </div>

          {/* CARD 2 */}
          <div className="immersive-video-box management-box">
            <div className="management-image-wrapper">
              <img src="/management2.png" alt="Mokhsh Project Module" />
            </div>

            <h3 className="management-title">Mokhsh- Project Module</h3>

            <button className="management-link">Visit Now</button>
          </div>
        </div>
      )}
      {/* Bottom Navbar */}
      <BottomNavbar />
      {/* Connect Section */}
      <Connect />
    </div>
  );
}

export default Products;
