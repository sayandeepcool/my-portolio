import React, { useState } from "react";
import { useIntersection } from "../hooks/useIntersection";

const projectsData = [
  {
    title: "Personal Portfolio",
    description: "A personal portfolio e-commerce solution with HTML, CSS, JavaScript frontend.",
    tech: ["HTML", "CSS", "JavaScript"],
    category: "fullstack",
    icon: "fas fa-laptop-code",
    link: "#",
    github: "#",
  },
  {
    title: "School Management System",
    description:
      "Frontend project designed to manage school operations digitally: student details, marks, and parent views.",
    tech: ["HTML", "CSS", "Tailwind CSS", "JavaScript"],
    category: "web",
    icon: "fas fa-chart-line",
    link: "#",
    github: "#",
  },
  {
    title: "Medical Store Management System",
    description:
      "Medisync: inventory and sales management solution for pharmacies, with responsive dashboards.",
    tech: ["HTML", "CSS", "Tailwind CSS", "JavaScript"],
    category: "web",
    icon: "fas fa-chart-line",
    link: "#",
    github: "#",
  },
];

const Projects = () => {
  const [filter, setFilter] = useState("all");
  useIntersection(".projects");

  const filteredProjects =
    filter === "all" ? projectsData : projectsData.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="project-filter">
          {["all", "web"].map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f === "all" ? "All" : "Web Apps"}
            </button>
          ))}
        </div>
        <div className="project-grid">
          {filteredProjects.map((p) => (
            <div key={p.title} className="project-card" data-category={p.category}>
              <div className="project-image">
                <div className="project-placeholder">
                  <i className={p.icon}></i>
                </div>
                <div className="project-overlay">
                  <a href={p.link} className="project-link" target="_blank" rel="noopener noreferrer">
                    <i className="fas fa-external-link-alt"></i>
                  </a>
                  <a href={p.github} className="project-github" target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-github"></i>
                  </a>
                </div>
              </div>
              <div className="project-content">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="project-tech">
                  {p.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;