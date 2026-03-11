import React, { useEffect, useState } from "react";
import { useIntersection } from "../hooks/useIntersection";

const skillsData = {
  frontend: [
    { name: "HTML5", percentage: 95 },
    { name: "CSS", percentage: 90 },
    { name: "JavaScript", percentage: 88 },
    { name: "React.js", percentage: 85 },
  ],
  languages: [
    { name: "C", percentage: 80 },
    { name: "C++", percentage: 75 },
    { name: "Java", percentage: 70 },
    { name: "Python", percentage: 82 },
  ],
};

const SkillItem = ({ name, percentage, animate }) => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (animate) {
      const t = setTimeout(() => setWidth(percentage), 300);
      return () => clearTimeout(t);
    }
  }, [animate, percentage]);

  return (
    <div className="skill-item">
      <div className="skill-info">
        <span className="skill-name">{name}</span>
        <span className="skill-percentage">{percentage}%</span>
      </div>
      <div className="skill-bar">
        <div className="skill-progress" style={{ width: `${width}%` }}></div>
      </div>
    </div>
  );
};

const Skills = () => {
  const [animateBars, setAnimateBars] = useState(false);

  // Trigger animation when section comes into view
  useIntersection(".skills", () => setAnimateBars(true));

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <h2 className="section-title">Skills & Technologies</h2>
        <div className="skills-container">
          <div className="skill-category">
            <h3>Frontend</h3>
            <div className="skill-list">
              {skillsData.frontend.map((s) => (
                <SkillItem
                  key={s.name}
                  name={s.name}
                  percentage={s.percentage}
                  animate={animateBars}
                />
              ))}
            </div>
          </div>
          <div className="skill-category">
            <h3>Programming Languages</h3>
            <div className="skill-list">
              {skillsData.languages.map((s) => (
                <SkillItem
                  key={s.name}
                  name={s.name}
                  percentage={s.percentage}
                  animate={animateBars}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;