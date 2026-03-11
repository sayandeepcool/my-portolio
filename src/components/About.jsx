import React from "react";
import profile from "../assets/profile.jpg";
import { useIntersection } from "../hooks/useIntersection";

const About = () => {
  useIntersection(".about, .about-container", (el) => {
    // could trigger counters here if needed
  });

  return (
    <section id="about" className="section about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-container">
          <div className="about-image">
            <div className="profile-photo">
              <img src={profile} alt="Sayandeep Roy - Full Stack Developer" />
            </div>
            <div className="social-links">
              <a href="https://github.com/sayandeeproy" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-github"></i>
              </a>
              <a href="https://linkedin.com/in/sayandeeproy" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="https://twitter.com/sayandeeproy" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="mailto:sayandeep.roy@email.com">
                <i className="fas fa-envelope"></i>
              </a>
            </div>
          </div>
          <div className="about-content">
            <p className="about-intro">
              Hello! I'm <strong>Sayandeep Roy</strong>, a passionate Full Stack Developer with a love for creating
              beautiful, functional, and user-friendly web applications.
            </p>
            <p>
              I specialize in modern web technologies and enjoy tackling complex problems with elegant solutions. My goal
              is to build applications that not only look great but also provide exceptional user experiences.
            </p>
            <p>
              When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or
              sharing knowledge with the developer community.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;