import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer" id={"footer"}>
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Portfolio</h3>
            <p>
              A passionate developer creating amazing digital experiences 
              with modern technologies and clean design.
            </p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#portfolio" onClick={() => window.location.href = '#hero'}>Home</a></li>
              <li><a href="#portfolio" onClick={() => window.location.href = '#portfolio'}>Projects</a></li>
              <li><a href="#contact" onClick={() => window.location.href = '#contact'}>Contact</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Services</h4>
            <ul>
              <li>Web Development</li>
              <li>Mobile Apps</li>
              <li>UI/UX Design</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="footer-social">
              <a href="https://github.com/tanner-miller5" target="_blank" rel="noopener noreferrer">
                  GitHub
              </a>
              <a href="https://www.linkedin.com/in/marcusmiller55/" target="_blank" rel="noopener noreferrer">
                  LinkedIn
              </a>
            </div>
            <button className="back-to-top" onClick={scrollToTop}>
              ↑ Back to Top
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} Portfolio. All rights reserved. 
            Built with React and lots of ☕
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
