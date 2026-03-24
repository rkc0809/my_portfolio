import React from 'react';
import { ABOUT_DATA } from '../data/content';
import { ShieldCheck } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section">
      <h2 className="section-title">About Me</h2>
      
      <div className="about-grid">
        <div className="about-image-wrapper">
          <div className="image-frame">
            <img src="/profilepic.png" alt="Profile" className="profile-img" />
          </div>
        </div>
        
        <div className="about-content">
          <p className="about-summary">{ABOUT_DATA.summary}</p>
          
          <ul className="about-highlights">
            {ABOUT_DATA.highlights.map((highlight, index) => (
              <li key={index} className="highlight-item">
                <ShieldCheck className="highlight-icon" size={24} />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
