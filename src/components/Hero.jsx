import React, { useEffect } from "react";
import { useTypingEffect } from "../hooks/useTypingEffect";
import profile from "../assets/profile.jpg";

const Hero = () => {
  const words = [
    "Full Stack Developer",
    "Web Developer",
    "Frontend Specialist",
    "Backend Developer",
    "Problem Solver",
    "Tech Enthusiast",
  ];
  const typed = useTypingEffect(words, 2000);

  // Parallax effect
  useEffect(() => {
    const handler = () => {
      const hero = document.querySelector(".hero");
      if (hero) hero.style.transform = `translateY(${window.pageYOffset * 0.5}px)`;
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1>
            Hello, I'm <span className="name">Sayandeep Roy</span>
          </h1>
          <h2 className="typing-text">
            <span className="typing-prefix">I'm a </span>
            <span className="typing-words">{typed}</span>
            <span className="cursor">|</span>
          </h2>
          <p className="hero-description">
            Passionate Full Stack Developer creating innovative web solutions with modern technologies and clean,
            efficient code.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-secondary">Get In Touch</a>
          </div>
        </div>
        <div className="hero-image">
          <div className="profile-photo">
            <img src={profile} alt="Sayandeep Roy - Full Stack Developer" />
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <span>Scroll Down</span>
        <i className="fas fa-chevron-down"></i>
      </div>
    </section>
  );
};

export default Hero;