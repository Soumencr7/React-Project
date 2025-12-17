import React, { useState } from "react";
import "./Services.css";
import Connect from "./Connect"; // Keeps its import
import BottomNavbar from "./components/BottomNavbar"; // Keeps its import

// ===================================
// 🧱 SERVICE CARD DATA
// Using the image paths based on your file names: /1stone.jpg, /2ndone.jpg, /3rdone.jpg
// ===================================
const servicesData = [
  {
    id: "ar",
    title: "Augmented Reality",
    description:
      "The real-time integration of data with the environment around the user is known as augmented reality (AR). We bring products to life with Augmented Reality (AR), by creating an interactive experience. This is done by overlaying the digital content onto the real world.",
    image: "/1stone.jpg", // Augmented Reality
    tech: [
      {
        name: "Unity",
        description:
          "A powerful game engine used for creating 2D, 3D, AR, and VR applications. It supports C# scripting and cross-platform deployment.",
      },
      {
        name: "C#",
        description:
          "An object-oriented programming language developed by Microsoft. It is commonly used with the .NET framework and in Unity game development.",
      },
      {
        name: "AR JS",
        description:
          "A JavaScript library that brings augmented reality to the web using WebXR and WebGL. It allows marker-based AR directly in browsers.",
      },
      {
        name: "Three JS",
        description:
          "A lightweight JavaScript library for creating and displaying animated 3D graphics in the browser. It uses WebGL for rendering.",
      },
    ],
  },
  {
    id: "vr",
    title: "Virtual Reality",
    description:
      "Ship into the future with Virtual Reality (VR). We craft immersive simulations for architectural walkthroughs and product demonstrations, enabling clients to explore spaces and products in a realistic, virtual setting.",
    image: "/2ndone.jpg", // Virtual Reality
    tech: [
      {
        name: "Unreal Engine",
        description:
          "A powerful, open-source 3D creation tool known for its high-fidelity graphics and use in complex simulations.",
      },
      {
        name: "Blender",
        description:
          "A free and open-source 3D computer graphics software toolset used for creating animated films, visual effects, and 3D models.",
      },
      {
        name: "Oculus SDK",
        description:
          "The official development kit for building applications for the Meta Quest and Rift VR platforms.",
      },
    ],
  },
  {
    id: "iot",
    title: "Internet Of Things",
    description:
      "We integrate IoT technology to add dynamic, interactive features to our Prototype Model. These smart, connected solutions offer a deeper understanding in projects by providing real-time interactions and insights.",
    image: "/3rdone.jpg", // Internet Of Things
    tech: [
      {
        name: "MQTT",
        description:
          "A lightweight messaging protocol for small sensors and mobile devices, optimized for high latency or unreliable networks.",
      },
      {
        name: "Raspberry Pi",
        description:
          "A series of small single-board computers used to power various IoT devices and projects.",
      },
      {
        name: "Node.js",
        description:
          "A JavaScript runtime environment that allows you to execute JavaScript code on the server side, ideal for handling real-time IoT data.",
      },
    ],
  },

  {
    id: "ai",
    title: "Artificial Intelligence",
    description:
      "Artificial Intelligence (AI) is a broad field of computer science that focuses on creating machines or software that can perform tasks that normally require human intelligence.",
    image: "/4thone.jpg",
    tech: [
      {
        name: "Python",
        description:
          "A high-level, interpreted language known for its simplicity and versatility in web, AI, data science, and automation tasks.",
      },
      {
        name: "Graph Theory",
        description:
          "A field of mathematics focusing on graphs — collections of nodes and edges. It is used in networks, algorithms, and optimization.",
      },
      {
        name: "Sklearn",
        description:
          "A Python machine learning library (Scikit-learn) offering simple and efficient tools for data mining and analysis. It supports classification, regression, and clustering.",
      },
      {
        name: "Pandas",
        description:
          "A Python library for data manipulation and analysis. It provides data structures like DataFrames for handling structured data easily.",
      },
    ],
  },
  {
    id: "appweb",
    title: "App & Web Development",
    description:
      "We understand that your digital brand presence matters. We develop and design websites and mobile apps, personalized to your brand requirements using modern UI/UX, frameworks, and seamless integrations.",
    image: "/5thone.jpg",
    tech: [
      {
        name: "Python",
        description:
          "A high-level, interpreted language known for its simplicity and versatility in web, AI, data science, and automation tasks.",
      },
      {
        name: "Graph Theory",
        description:
          "A field of mathematics focusing on graphs — collections of nodes and edges. It is used in networks, algorithms, and optimization.",
      },
      {
        name: "Sklearn",
        description:
          "A Python machine learning library (Scikit-learn) offering simple and efficient tools for data mining and analysis. It supports classification, regression, and clustering.",
      },
      {
        name: "Pandas",
        description:
          "A Python library for data manipulation and analysis. It provides data structures like DataFrames for handling structured data easily.",
      },
    ],
  },
  {
    id: "digital",
    title: "Digital Marketing",
    description:
      "In today's digital world, we leverage AI and technology to help brands establish a strong online presence through SEO, research, strategic content, and more.",
    image: "/6thone.jpg",
    tech: [
      {
        name: "Python",
        description:
          "A high-level, interpreted language known for its simplicity and versatility in web, AI, data science, and automation tasks.",
      },
      {
        name: "Graph Theory",
        description:
          "A field of mathematics focusing on graphs — collections of nodes and edges. It is used in networks, algorithms, and optimization.",
      },
      {
        name: "Sklearn",
        description:
          "A Python machine learning library (Scikit-learn) offering simple and efficient tools for data mining and analysis. It supports classification, regression, and clustering.",
      },
      {
        name: "Pandas",
        description:
          "A Python library for data manipulation and analysis. It provides data structures like DataFrames for handling structured data easily.",
      },
    ],
  },
  {
    id: "ie",
    title: "Interactive",
    description:
      "Engagement is at the core of everything we do. By combining AR, VR, and IoT technologies, we create interactive experiences that captivate users, making communication and storytelling more powerful than ever.",
    image: "/7thone.jpg",
    tech: [
      {
        name: "Apartment Selector",
        description:
          "An Apartment Selector is an interactive tool that lets users filter and explore apartments based on preferences like Location, Rent, budget, Bedrooms etc.",
      },
      {
        name: "Hololens2",
        description:
          "Microsoft’s mixed reality headset that blends holograms with the real world. It supports spatial mapping and gesture interaction.",
      },
      {
        name: "Meta Quest",
        description:
          "A standalone VR headset developed by Meta (formerly Oculus). It enables immersive virtual reality experiences without a PC.",
      },
    ],
  },
  {
    id: "pd",
    title: "Product",
    description:
      "The products include intelligent CRMs and custom web applications. Each solution is crafted to enhance user experience and streamline complex workflows.",
    image: "/8thone.jpg",
    tech: [
      {
        name: "Slice View",
        description:
          "In the context of layout, a slice view refers to how content is divided into sections or “slices” that adapt and change depending on the screen size, such as mobile, tablet, or desktop.",
      },
      {
        name: "Holograph",
        description:
          "The use of interconnected devices to automate tasks and processes across homes, industries, and smart systems. It involves sensors, actuators, and cloud-based control.",
      },
      {
        name: "IOT Automation",
        description:
          "The use of interconnected devices to automate tasks and processes in homes, industries, and smart systems, powered by sensors, actuators, and cloud integration.",
      },
    ],
  },
];

// ===================================
// ⚙️ CUTTING EDGE TECHNOLOGY COMPONENT (from your last prompt)
// This is where the code goes.
// ===================================
const CuttingEdgeTechnology = () => {
  const [hoveredItem, setHoveredItem] = useState(null);

  const items = [
    {
      id: "high-performance",
      title: "High Performance",
      description:
        "Our technology is designed to deliver exceptional performance and efficiency.",
      imageName: "cutting1.png",
    },
    {
      id: "interactivity",
      title: "Interactivity",
      description:
        "An easy-to-use interface that engages users with dynamic and interactive features.",
      imageName: "cutting2.png",
    },
    {
      id: "cross-platform",
      title: "Cross-Platform Compatibility",
      description:
        "Thoughtfully designed for all devices and platforms, ensuring consistent performance.",
      imageName: "cutting3.png",
    },
  ];

  return (
    <section className="cutting-edge-technology">
      <h2>Cutting Edge Technology</h2>
      <div className="items-container">
        {items.map((item) => (
          <div
            key={item.id}
            className={`item-box ${hoveredItem === item.id ? "hovered" : ""}`}
            onMouseEnter={() => setHoveredItem(item.id)}
            onMouseLeave={() => setHoveredItem(null)}
          >
            <div className="item-header">
              <img
                src={`/${item.imageName}`}
                alt={item.title}
                className="item-icon"
              />
              <h3 className="item-title">{item.title}</h3>
            </div>

            {/* The description only renders here when hovered */}
            {hoveredItem === item.id && (
              <div className="item-description">
                <p>{item.description}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

// ===================================
// 🌍 GLOBAL REACH
// ===================================
const GlobalReach = () => {
  const [hoveredItem, setHoveredItem] = useState(null);

  const items = [
    {
      id: "international-clientele",
      title: "International Clientele",
      description:
        "We collaborate with clients across the globe, ensuring premium quality at every step.",
      imageName: "global1.png",
    },
    {
      id: "multi-lingual",
      title: "Multi-Lingual Team",
      description:
        "A diverse team fluent in multiple languages ensures seamless communication.",
      imageName: "global2.png",
    },
    {
      id: "market-insights",
      title: "Global Market Insights",
      description:
        "We analyze worldwide digital trends to deliver data-driven innovation.",
      imageName: "global3.png",
    },
  ];

  return (
    <section className="cutting-edge-technology">
      <h2>Global Reach</h2>

      <div className="items-container">
        {items.map((item) => (
          <div
            key={item.id}
            className={`item-box ${hoveredItem === item.id ? "hovered" : ""}`}
            onMouseEnter={() => setHoveredItem(item.id)}
            onMouseLeave={() => setHoveredItem(null)}
          >
            <div className="item-header">
              <img
                src={`/${item.imageName}`}
                alt={item.title}
                className="item-icon"
              />
              <h3 className="item-title">{item.title}</h3>
            </div>

            {hoveredItem === item.id && (
              <div className="item-description">
                <p>{item.description}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

// ===================================
// 🤝 CLIENT-CENTRIC APPROACH
// ===================================
const ClientCentricApproach = () => {
  const [hoveredItem, setHoveredItem] = useState(null);

  const items = [
    {
      id: "personalized-service",
      title: "Personalized Service",
      description:
        "Tailored solutions crafted specifically for your business requirements.",
      imageName: "centric1.png",
    },
    {
      id: "collaborative-development",
      title: "Collaborative Development",
      description:
        "We work closely with clients to build exactly what they envision.",
      imageName: "centric2.png",
    },
    {
      id: "dedicated-partnership",
      title: "Dedicated Partnership",
      description:
        "Long-term strategic support that ensures consistent growth.",
      imageName: "centric3.png",
    },
  ];

  return (
    <section className="cutting-edge-technology">
      <h2>Client-Centric Approach</h2>

      <div className="items-container">
        {items.map((item) => (
          <div
            key={item.id}
            className={`item-box ${hoveredItem === item.id ? "hovered" : ""}`}
            onMouseEnter={() => setHoveredItem(item.id)}
            onMouseLeave={() => setHoveredItem(null)}
          >
            <div className="item-header">
              <img
                src={`/${item.imageName}`}
                alt={item.title}
                className="item-icon"
              />
              <h3 className="item-title">{item.title}</h3>
            </div>

            {hoveredItem === item.id && (
              <div className="item-description">
                <p>{item.description}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

// ===================================
// ⚙️ REUSABLE SERVICE CARD COMPONENT
// ===================================
const ServiceCard = ({ service }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  // activeDescription now stores an object: { name, description }
  const [activeDescription, setActiveDescription] = useState(null);

  // Toggle the flip state when clicked
  const handleFlip = () => setIsFlipped(!isFlipped);

  const handleMouseEnter = (name, description) => {
    // Only show description on the back side
    if (isFlipped) {
      setActiveDescription({ name, description });
    }
  };

  const handleMouseLeave = () => {
    setActiveDescription(null);
  };

  return (
    <div
      className={`service-card ${isFlipped ? "is-flipped" : ""}`}
      onClick={handleFlip}
    >
      <div className="card-inner">
        {/* === CARD FRONT SIDE === */}
        <div
          className="card-face card-front"
          style={{
            backgroundImage: `url(${service.image})`,
            cursor: "pointer",
          }}
        >
          <div className="content-overlay">
            <h2 className="card-title">{service.title}</h2>
            <p className="card-paragraph">{service.description}</p>
            <div className="card-footer">
              <div className="info-section">
                <span>info</span>
                <span className="plus-icon">+</span>
              </div>
              {/* This acts as the View More text placeholder */}
              <div className="view-more-placeholder">View More</div>
            </div>
          </div>
        </div>

        {/* === CARD BACK SIDE === */}
        <div
          className="card-face card-back"
          style={{
            backgroundImage: `url(${service.image})`,
            cursor: "pointer",
          }}
        >
          {/* DESCRIPTION BOX (Positioned at the top, wide) */}
          {activeDescription && (
            <div
              className="description-box"
              // Stop the card flip event when clicking inside the description box
              onClick={(e) => e.stopPropagation()}
            >
              {/* Display the title first */}
              <p className="tech-title">{activeDescription.name}</p>
              {/* Then the description */}
              <p>{activeDescription.description}</p>
            </div>
          )}

          <div className="tech-buttons-container">
            {service.tech.map((tech) => (
              <button
                key={tech.name}
                className="tech-button"
                // Stop the card flip event when clicking on a button
                onClick={(e) => e.stopPropagation()}
                // Updated to pass both tech.name and tech.description
                onMouseEnter={() =>
                  handleMouseEnter(tech.name, tech.description)
                }
                onMouseLeave={handleMouseLeave}
              >
                {tech.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ===================================
// 🏠 MAIN SERVICES COMPONENT
// ===================================
function Services() {
  return (
    <div className="services-page">
      {/* ==============================
          TOP HEADER BANNER
      =============================== */}
      <div className="services-banner">
        <img
          src="/matratechlogo.png"
          alt="Matratech Logo"
          className="services-logo-left"
        />

        <h1 className="services-title">OUR SERVICES</h1>

        <a
          href="https://mayabious.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/mayabiouslogo.png"
            alt="Mayabious Logo"
            className="services-logo-right"
          />
        </a>
      </div>

      {/* ==============================
          SERVICE CARDS SECTION
      =============================== */}
      <div className="services-grid-container">
        <div className="services-grid">
          {servicesData.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>

      {/* WHY US SECTION */}
      <div className="why-us-container">
        <h2 className="why-title">WHY US?</h2>
        <p className="why-desc">
          We partner in your success story to ensure you stay ahead of trends,
          technology, market dynamics, and innovative solutions. By leveraging
          the latest advancements, we deliver scalable, efficient, and
          future-ready solutions tailored to your unique goals.
        </p>
      </div>

      <CuttingEdgeTechnology />
      <GlobalReach />
      <ClientCentricApproach />

      {/* ========================================================= */}
      {/* CONNECT SECTION */}
      {/* ========================================================= */}
      <Connect />

      {/* Bottom navigation bar */}
      <BottomNavbar />
    </div>
  );
}
export default Services;
