import React, { useState, useEffect } from "react";
import "./ServicesAnimated.css";

const services = [
  {
    title: "Augmented Reality",
    img: "/Augmented Reality.jpg",
    description:
      "Augmented Reality (AR) integrates digital information with the user's environment in real time."
  },
  {
    title: "Virtual Reality",
    img: "/Virtual Reality.jpg",
    description:
      "Virtual Reality (VR) immerses users in a fully digital environment with interactive elements."
  },
  {
    title: "Internet of Things",
    img: "/Internet of Things.jpg",
    description:
      "We integrate IoT technology to add dynamic, interactive features to our scale models. These smart, connected solutions offer a deeper understanding of projects by providing real-time interactions and insights."
  },
  {
    title: "Website & Mobile App",
    img: "/Website & Mobile App.jpg",
    description:
      "Custom websites and mobile apps designed for seamless user experience and functionality."
  },
  {
    title: "Digital & AI Marketing",
    img: "/Digital & AI Marketing.jpg",
    description:
      "Marketing strategies powered by digital tools and artificial intelligence for optimal reach."
  },
  {
    title: "Interactive & Tech Integration",
    img: "/Interactive & Tech Integration.jpg",
    description:
      "Integrating cutting-edge technology for interactive and immersive user experiences."
  }
];

export default function ServicesAnimated() {
  const [active, setActive] = useState(null);
  const [descIndex, setDescIndex] = useState(null);
  const [showImg, setShowImg] = useState(false);

  useEffect(() => {
    if (active !== null) {
      setTimeout(() => setShowImg(true), 20);
    } else {
      setShowImg(false);
    }
  }, [active]);

  return (
    <div className="services-wrapper">
      <h2 className="services-title">OUR SERVICES</h2>
      <p className="services-subtitle">Where ideas come to life</p>
      <div className="services-container">
        <div className="services-list">
          {services.map((item, index) => {
            const isActive = active === index;
            return (
              <React.Fragment key={index}>
                <div className="service-row">
                  <div
                    className={`service-item${isActive ? " active" : ""}`}
                    onMouseEnter={() => setActive(index)}
                    onMouseLeave={() => setActive(null)}
                  >
                    {item.title}
                  </div>

                  <div className="flex-spacer" />

                  <div className="services-image-inline">
                    {isActive && (
                      <img
                        src={item.img}
                        alt="service-img"
                        className={`service-fade-img${showImg ? " show" : ""}`}
                      />
                    )}
                  </div>
                  <div
                    className="plus-icon"
                    onClick={() =>
                      setDescIndex(descIndex === index ? null : index)
                    }
                  >
                    {descIndex === index ? "−" : "+"}
                  </div>
                </div>

                {descIndex === index && (
                  <div className="service-description">
                    <p>{item.description}</p>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
}
