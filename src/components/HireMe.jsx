import React from 'react';
import { Mail, Download } from 'lucide-react';
import './HireMe.css';

const HireMe = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    alert('Thank you for reaching out! I will get back to you soon.');
  };

  return (
    <section id="hireme" className="hireme-section">
      <h2 className="section-title">Let's Work Together</h2>
      
      <div className="hireme-container">
        <div className="hireme-info">
          <h3 className="hireme-heading">Accepting New Clients</h3>
          <p className="hireme-text">
            I'm currently accepting new freelance projects for SOC analysis, GRC auditing, and custom cybersecurity solutions. Reach out to discuss how we can secure your critical assets.
          </p>
          
          <div className="hireme-actions">
            <a href="mailto:contact@example.com" className="btn-solid">
              <Mail size={20} />
              Request a Quote
            </a>
          </div>
        </div>
        
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name" className="form-label">Name</label>
            <input type="text" id="name" className="form-input" placeholder="John Doe" required />
          </div>
          
          <div className="form-group">
            <label htmlFor="email" className="form-label">Email</label>
            <input type="email" id="email" className="form-input" placeholder="john@company.com" required />
          </div>
          
          <div className="form-group">
            <label htmlFor="message" className="form-label">Message</label>
            <textarea id="message" rows="5" className="form-input" placeholder="How can I help you?" required></textarea>
          </div>
          
          <button type="submit" className="btn-solid submit-btn">Send Message</button>
        </form>
      </div>
    </section>
  );
};

export default HireMe;
