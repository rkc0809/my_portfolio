import React from 'react';
import { HERO_DATA } from '../data/content';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-background animate-fade-in">
        <img src="/sequence.webp" alt="Animated Cyber Background" loading="lazy" />
        <div className="hero-overlay"></div>
      </div>
      
      <div className="hero-content">
        <h1 className="hero-title animate-fade-in delay-1">{HERO_DATA.title}</h1>
        <p className="hero-subtitle animate-fade-in delay-2">{HERO_DATA.subtitle}</p>
        
        <div className="hero-cta animate-fade-in delay-3">
          <a href="#projects" className="btn-solid">View Portfolio</a>
          <a href="#hireme" className="btn-primary">Book Consultation</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
