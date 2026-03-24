import React from 'react';
import { SKILLS_DATA } from '../data/content';
import './Skills.css';

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <h2 className="section-title">Skills & Capabilities</h2>
      
      <div className="skills-grid">
        {Object.entries(SKILLS_DATA).map(([category, skills]) => (
          <div key={category} className="skill-card">
            <h3 className="category-title">{category}</h3>
            <ul className="skill-list">
              {skills.map((skill, index) => (
                <li key={index} className="skill-item">
                  <span className="skill-dot"></span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
