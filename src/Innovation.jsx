import PageBanner from "./components/PageBanner";
import Connect from "./Connect";
import BottomNavbar from "./components/BottomNavbar";
import "./Innovation.css";

function Innovation() {
  return (
    <div className="services-page">
      <PageBanner title="INNOVATION" />

      {/* ================= IOT AUTOMATION ================= */}
      <div className="iotautomation-section-innovation">
        <div className="iotautomation-left">
          <h2 className="iotautomation-heading">IOT AUTOMATION</h2>
          <p className="iotautomation-tagline">
            Real-time Monitoring & Control Solutions
          </p>
        </div>

        <div className="iotautomation-right">
          <p>
            Developed a smart automation system using IoT sensors and
            microcontrollers to remotely monitor and control home or industrial
            devices. The system enabled real-time data transmission, automated
            decision-making, and remote access via a web or mobile interface.
          </p>

          <button className="right-outline-btn">
            <span className="btn-text">Learn More</span>
            <span className="btn-arrow">&gt;</span>
          </button>
        </div>
      </div>

      {/* IOT IMAGE */}
      <div className="iotautomation-image-wrap">
        <img
          src="/iotautomation1.jpg"
          alt="IoT Automation"
          className="iotautomation-image"
        />
      </div>

      {/* ================= SLICE VIEW (ADDED SECTION) ================= */}
      <section className="innovation-section">
        {/* LEFT IMAGE */}
        <div className="innovation-image-wrap">
          <img
            src="/iotautomation2.jpg"
            alt="Slice View"
            className="innovation-image"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div className="innovation-content">
          <h2 className="innovation-title">SLICE VIEW</h2>
          <p className="innovation-subtitle">
            Interactive 3D Data Visualization
          </p>

          <p className="innovation-desc">
            Developed a specialized software tool for interactive 3D data
            segmentation and real-time visualization. This application allows
            users to dynamically slice through intricate three-dimensional
            models, such as architectural structures or complex assemblies,
            providing detailed cross-sectional views of their interiors.
          </p>

          <button className="right-outline-btn">
            <span className="btn-text">Learn More</span>
            <span className="btn-arrow">→</span>
          </button>
        </div>
      </section>

      {/* ================= CESC TRANSMISSION ================= */}
      <section className="innovation-alt-section reverse">
        {/* CONTENT LEFT */}
        <div className="innovation-content">
          <h2 className="innovation-title">
            CESC TRANSMISSION <br /> TOWER TRAINING MODULE
          </h2>

          <p className="innovation-subtitle">
            Immersive Simulation for Enhanced Field Readiness
          </p>

          <p className="innovation-desc">
            Designed a virtual training module for CESC personnel to simulate
            real-life scenarios around transmission tower operations. The
            interactive module includes safety protocols, fault identification,
            and live monitoring exercises.
          </p>

          <button className="right-outline-btn">
            <span className="btn-text">Learn More</span>
            <span className="btn-arrow">&gt;</span>
          </button>
        </div>

        {/* IMAGE RIGHT */}
        <div className="innovation-image-wrap">
          <img
            src="/iotautomation3.jpg"
            alt="CESC Training"
            className="innovation-image"
          />
        </div>
      </section>
      {/* ================= ELECTRICAL MACHINE SIMULATION ================= */}
      <div className="electrical-machine-section">
        <div className="electrical-machine-left">
          <h2 className="electrical-machine-heading">
            ELECTRICAL MACHINE SIMULATION
          </h2>
          <p className="electrical-machine-tagline">
            Dynamic Visualization for Education and Research
          </p>
        </div>

        <div className="electrical-machine-right">
          <p>
            Developed an interactive simulation platform for electrical
            machines, enabling students and researchers to visualize machine
            behavior dynamically. The system includes real-time performance
            metrics, fault scenarios, and experimental control for enhanced
            learning and research applications.
          </p>
        </div>
      </div>

      {/* ================= ELECTRICAL MACHINE SIMULATION IMAGES ================= */}
      <div className="electrical-simulation-images">
        <img src="/electric1.jpg" alt="Electrical Simulation 1" />
        <img src="/electric2.jpg" alt="Electrical Simulation 2" />
        <img src="/electric3.jpg" alt="Electrical Simulation 3" />
        <img src="/electric4.jpg" alt="Electrical Simulation 4" />
      </div>

      {/* ================= SUSTAINABLE PRODUCT RECOMMENDATIONS AI ================= */}
      <section className="innovation-alt-section">
        {/* CONTENT LEFT */}
        <div className="innovation-content">
          <h2 className="innovation-title">
            SUSTAINABLE PRODUCT <br /> RECOMMENDATIONS AI
          </h2>

          <p className="innovation-subtitle">
            Driving Eco-Conscious Consumer Choices
          </p>

          <p className="innovation-desc">
            Built an AI-powered recommendation engine that suggests eco-friendly
            and sustainable products to consumers. The system leverages user
            preferences and environmental impact data to prioritize low-carbon,
            recyclable, and energy-efficient product options.
          </p>

          <button className="right-outline-btn">
            <span className="btn-text">Learn More</span>
            <span className="btn-arrow">&gt;</span>
          </button>
        </div>

        {/* IMAGE RIGHT */}
        <div className="innovation-image-wrap">
          <img
            src="/sustainable.jpg"
            alt="Sustainable Product Recommendations AI"
            className="innovation-image"
          />
        </div>
      </section>
      {/* ================= HOLOGRAPHIC INNOVATION ================= */}
      <div className="innovation-alt-section">
        {/* IMAGE */}
        <div className="innovation-image-wrap">
          <img
            src="/holo.jpg"
            alt="Holographic Interactive Dollhouse Viewer"
            className="innovation-image"
          />
        </div>

        {/* CONTENT */}
        <div className="innovation-content">
          <h2 className="innovation-title">
            HOLOGRAPHIC INTERACTIVE DOLLHOUSE VIEWER
          </h2>

          <p className="innovation-subtitle">
            Engaging Immersive Experiences Through 3D Holography
          </p>

          <p className="innovation-desc">
            Developed a 3D holographic display system for visualizing a
            dollhouse model with interactive controls. Users can explore rooms,
            control lighting and furniture placement, and view animations,
            enhancing user engagement through immersive storytelling.
          </p>

          <button className="right-outline-btn">Learn More →</button>
        </div>
      </div>

      <BottomNavbar />
      <Connect />
    </div>
  );
}

export default Innovation;
