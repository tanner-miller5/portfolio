import React, { useState } from 'react';
import VideoModal from './VideoModal';
import './ProjectCard.css';

const ProjectCard = ({ project }) => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <>
      <div className="project-card">
        <div className="project-image">
          <img src={project.image} alt={project.title} />
          <div className="project-overlay">
            <button 
              className="overlay-btn video-btn"
              onClick={() => setIsVideoOpen(true)}
            >
              ▶ Watch Demo
            </button>
          </div>
        </div>
        
        <div className="project-content">
          <h3 className="project-title">{project.title}</h3>
          <p className="project-description">{project.description}</p>
          
          <div className="project-technologies">
            {project.technologies.map((tech, index) => (
              <span key={index} className="tech-tag">{tech}</span>
            ))}
          </div>
          
          <div className="project-links">
            <a 
              href={project.liveUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Live Demo
            </a>
            <a 
              href={project.githubUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
      
      <VideoModal 
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        videoUrl={project.videoUrl}
        title={project.title}
      />
    </>
  );
};

export default ProjectCard;
