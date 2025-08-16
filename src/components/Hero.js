import React from 'react';
import './Hero.css';

const Hero = () => {
  const scrollToPortfolio = () => {
    const element = document.getElementById('portfolio');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>
              <span className="gradient-text">Creative Developer</span>
              <br />
              Building Amazing Digital Experiences
            </h1>
            <p>
              Welcome to my portfolio! I'm a passionate developer who loves creating 
              innovative web applications and digital solutions. Explore my projects 
              and see what I've been working on.
            </p>
            <div className="hero-buttons">
              <button className="btn" onClick={scrollToPortfolio}>
                View My Work
              </button>
              <a href="#contact" className="btn btn-secondary">
                Get In Touch
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="floating-card">
              <div className="card-content">
                <h3>Latest Project</h3>
                <p>Interactive web application with modern UI/UX</p>
              </div>
            </div>
            <div className="tech-stack">
              <div className="tech-item">React</div>
              <div className="tech-item">JavaScript</div>
              <div className="tech-item">CSS3</div>
              <div className="tech-item">HTML5</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
