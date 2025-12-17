import React, { useState, useEffect } from "react";
import "./Slider.css";

const slideInfos = [
  { title: "Virtual Reality", img: "/virtualslide1.png" },
  { title: "Websites & Apps", img: "/websiteappslide2.png" },
  { title: "Digital & AI Marketing", img: "/digitalAislide3.png" },
  { title: "Artificial Intelligence", img: "/Artificialintaligenceslide4.png" },
  { title: "Internet Of Things", img: "/internetofthingsslide5.png" },
  { title: "Interactive & Tech-Integration", img: "/interactiveslide6.png" },
];

// generate three stages per slide
const slides = [];
slideInfos.forEach(slide => {
  slides.push({ stage: 1, title: slide.title, img: null });           // Title only
  slides.push({ stage: 2, title: null, img: slide.img });            // Image only
  slides.push({ stage: 3, title: slide.title, img: slide.img });     // Both
});

const Slider = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((activeIndex + 1) % slides.length);
    }, 2100); // 2.1s per slide; adjust timing as desired
    return () => clearInterval(interval);
  }, [activeIndex]);

  return (
    <div className="slider-main">
      {/* Slide loop */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`slide-content ${i === activeIndex ? "active" : ""}`}
        >
          {/* Stage 2 & 3: show image */}
          {slide.img && (
            <img src={slide.img} className="slider-img" alt={slide.title || "slide"} />
          )}
          {/* Stage 1 & 3: show title */}
          {slide.title && slide.stage !== 2 && (
            <div className="slide-title">{slide.title}</div>
          )}
        </div>
      ))}

      {/* Simple dots indicator */}
      <div className="slide-indicators">
        {slideInfos.map((_, idx) => (
          <span key={idx}
            className={`dot ${Math.floor(activeIndex / 3) === idx ? "active" : ""}`}></span>
        ))}
      </div>
    </div>
  );
};

export default Slider;
