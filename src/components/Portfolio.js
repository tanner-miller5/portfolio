import React, { useState } from 'react';
import './Portfolio.css';

const Portfolio = () => {
  const [filter, setFilter] = useState('all');
  
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A modern e-commerce platform built with React and Node.js, featuring user authentication, payment integration, and admin dashboard.",
      category: "web",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
      video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      demoLink: "https://example-ecommerce.com",
      githubLink: "https://github.com/username/ecommerce-project",
      technologies: ["React", "Node.js", "MongoDB", "Express"]
    },
    {
      id: 2,
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
      category: "web",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
      video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      demoLink: "https://example-taskapp.com",
      githubLink: "https://github.com/username/task-management",
      technologies: ["React", "Firebase", "Material-UI", "Socket.io"]
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description: "A beautiful weather dashboard with interactive maps, forecasts, and location-based weather data visualization.",
      category: "web",
      image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&h=400&fit=crop",
      video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      demoLink: "https://example-weather.com",
      githubLink: "https://github.com/username/weather-dashboard",
      technologies: ["JavaScript", "CSS3", "Weather API", "Chart.js"]
    },
    {
      id: 4,
      title: "Mobile Fitness App",
      description: "A cross-platform mobile fitness tracking app with workout plans, progress tracking, and social features.",
      category: "mobile",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
      video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      demoLink: "https://example-fitness.com",
      githubLink: "https://github.com/username/fitness-app",
      technologies: ["React Native", "Redux", "Firebase", "AsyncStorage"]
    },
    {
      id: 5,
      title: "Portfolio Website",
      description: "A responsive portfolio website showcasing creative design with smooth animations and modern UI patterns.",
      category: "design",
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop",
      video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      demoLink: "https://example-portfolio.com",
      githubLink: "https://github.com/username/portfolio-site",
      technologies: ["HTML5", "CSS3", "JavaScript", "GSAP"]
    },
    {
      id: 6,
      title: "Data Visualization Tool",
      description: "An interactive data visualization tool for analyzing business metrics with customizable charts and real-time data.",
      category: "web",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      demoLink: "https://example-dataviz.com",
      githubLink: "https://github.com/username/data-viz-tool",
      technologies: ["D3.js", "React", "Python", "PostgreSQL"]
    }
  ];

  const categories = [
    { key: 'all', label: 'All Projects' },
    { key: 'web', label: 'Web Apps' },
    { key: 'mobile', label: 'Mobile Apps' },
    { key: 'design', label: 'Design' }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  const [selectedProject, setSelectedProject] = useState(null);

  const openModal = (project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <div className="section-header">
          <h2>My Projects</h2>
          <p>A showcase of my recent work and projects</p>
        </div>

        <div className="portfolio-filters">
          {categories.map(category => (
            <button
              key={category.key}
              className={`filter-btn ${filter === category.key ? 'active' : ''}`}
              onClick={() => setFilter(category.key)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {filteredProjects.map(project => (
            <div key={project.id} className="portfolio-item">
              <div className="portfolio-image">
                <img src={project.image} alt={project.title} />
                <div className="portfolio-overlay">
                  <div className="overlay-content">
                    <h3>{project.title}</h3>
                    <p>{project.description.substring(0, 100)}...</p>
                    <div className="overlay-buttons">
                      <button 
                        className="btn"
                        onClick={() => openModal(project)}
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="portfolio-content">
                <h3>{project.title}</h3>
                <div className="technologies">
                  {project.technologies.slice(0, 3).map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            
            <div className="modal-header">
              <h2>{selectedProject.title}</h2>
            </div>
            
            <div className="modal-body">
              <div className="modal-video">
                <iframe
                  src={selectedProject.video}
                  title={selectedProject.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              
              <div className="modal-info">
                <p>{selectedProject.description}</p>
                
                <div className="modal-technologies">
                  <h4>Technologies Used:</h4>
                  <div className="tech-list">
                    {selectedProject.technologies.map((tech, index) => (
                      <span key={index} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
                
                <div className="modal-links">
                  <a 
                    href={selectedProject.demoLink} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn"
                  >
                    Live Demo
                  </a>
                  <a 
                    href={selectedProject.githubLink} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn btn-secondary"
                  >
                    View Code
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;
