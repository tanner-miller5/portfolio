import React, { useState } from 'react';
import './Portfolio.css';

const Portfolio = () => {
  const [filter, setFilter] = useState('all');
  
  const projects = [
    {
      id: 1,
      title: "Putt Putt",
      description: "A Putt-Putt built with React and Node.js.",
      category: "web",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
      video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      demoLink: "https://putt-putt-jkg99.ondigitalocean.app/",
      githubLink: "https://github.com/tanner-miller5/putt-putt",
      technologies: ["React", "Node.js", "Express"]
    },
    {
      id: 2,
      title: "P2P Roulette",
      description: "A peer to peer roulette game built with React, Node.js, Express, Socket.io, and PostgreSQL.",
      category: "web",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
      video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      demoLink: "https://p2p-roulette-client-ajame.ondigitalocean.app/",
      githubLink: "https://github.com/tanner-miller5/p2p-roulette",
      technologies: ["React", "Node.js", "Express", "Socket.io", "PostgreSQL"]
    },
    {
      id: 3,
      title: "Cylinder Connect 4",
      description: "A variant of the classic Connect 4 game with a twist. The board is shaped like a cylinder and spins.",
      category: "web",
      image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&h=400&fit=crop",
      video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      demoLink: "https://cylinder-connect-4-ceqvc.ondigitalocean.app/",
      githubLink: "https://github.com/tanner-miller5/spin4",
      technologies: ["React", "JavaScript", "CSS3"]
    },
    {
      id: 4,
      title: "Long-Term Memory Tester",
      description: "A long-term memory test designed to enhance memory retention and improve cognitive skills.",
      category: "web",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
      video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      demoLink: "https://memory-tester-client-d9b84.ondigitalocean.app/",
      githubLink: "https://github.com/tanner-miller5/memory-tester",
      technologies: ["React Native", "Redux", "PostgreSQL"]
    },
    {
      id: 5,
      title: "Nascar Betting App",
      description: "A responsive portfolio website showcasing creative design with smooth animations and modern UI patterns.",
      category: "design",
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop",
      video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      demoLink: "https://nascar-betting-client-okrk4.ondigitalocean.app/",
      githubLink: "https://github.com/tanner-miller5/nascar-betting",
      technologies: ["HTML5", "CSS3", "JavaScript", "GSAP"]
    },
    {
      id: 6,
      title: "Cylinder Chess",
      description: "An interactive data visualization tool for analyzing business metrics with customizable charts and real-time data.",
      category: "web",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      demoLink: "https://cylinder-snake-f9vrs.ondigitalocean.app/",
      githubLink: "https://github.com/tanner-miller5/snake-chess",
      technologies: ["React"]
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
