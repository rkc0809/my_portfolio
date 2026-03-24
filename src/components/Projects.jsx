import React from 'react';
import { PROJECTS_DATA } from '../data/content';
import { Terminal } from 'lucide-react';
import './Projects.css';

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <h2 className="section-title">Featured Projects</h2>
      
      <div className="projects-grid">
        {PROJECTS_DATA.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-header">
              <Terminal className="project-icon" size={28} />
              <h3 className="project-title">{project.title}</h3>
            </div>
            
            <p className="project-description">{project.description}</p>
            
            <div className="project-tools">
              {project.tools.map((tool, idx) => (
                <span key={idx} className="tool-badge">{tool}</span>
              ))}
            </div>
            
            <div className="project-outcome">
              <strong>Outcome: </strong> {project.outcome}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
