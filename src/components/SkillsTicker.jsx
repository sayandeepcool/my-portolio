import React from "react";
import "./SkillsTicker.css";

const skills = [
  { name: "C", icon: "/assets/skills/c.png" },
  { name: "HTML5", icon: "/assets/skills/html.png" },
  { name: "CSS3", icon: "/assets/skills/css.png" },
  { name: "JavaScript", icon: "/assets/skills/js.png" },
  { name: "React", icon: "/assets/skills/react.png" },
  { name: "Python", icon: "/assets/skills/python.png" },
  { name: "Java", icon: "/assets/skills/java.png" },
];

const SkillsTicker = () => {
  return (
    <div className="skills-ticker">
      <div className="ticker-track">
        {skills.concat(skills).map((skill, i) => (
          <div key={i} className="ticker-item">
            <img src={skill.icon} alt={skill.name} />
            <span>{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
import SkillsTicker from "./SkillsTicker";

const Skills = () => (
  <section id="skills" className="section skills">
    <div className="container">
      <h2 className="section-title">Skills & Technologies</h2>
      <SkillsTicker />
      {/* keep your skill bars below */}
    </div>
  </section>
);

export default SkillsTicker;