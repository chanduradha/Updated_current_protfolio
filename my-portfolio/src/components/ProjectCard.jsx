// import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
// import './ProjectCard.css';

// const ProjectCard = ({ project }) => {
//   return (
//     <div className={`project-card ${project.featured ? 'featured' : ''}`}>
//       {project.featured && <div className="featured-badge">Featured</div>}
      
//       <div className="project-header">
//         <h3 className="project-title">{project.title}</h3>
//         {project.client && <span className="project-client">Client: {project.client}</span>}
//         <span className="project-type">{project.type}</span>
//       </div>

//       <p className="project-description">{project.description}</p>

//       <div className="project-features">
//         <h4>Key Features:</h4>
//         <ul>
//           {project.features.map((feature, index) => (
//             <li key={index}>{feature}</li>
//           ))}
//         </ul>
//       </div>

//       <div className="project-tech">
//         {project.technologies.map((tech, index) => (
//           <span key={index} className="tech-tag">{tech}</span>
//         ))}
//       </div>

//       <div className="project-links">
//         <a 
//           href={project.github} 
//           target="_blank" 
//           rel="noopener noreferrer"
//           className="project-link"
//         >
//           <FaGithub /> Documentation
//         </a>
//       </div>
//     </div>
//   );
// };

// export default ProjectCard;





//'''''''''previous working code''''''''//
// import { FaGithub } from 'react-icons/fa';
// import './ProjectCard.css';

// const ProjectCard = ({ project }) => {
//   return (
//     <div className="project-card">
//       {/* Project Image */}
//       {project.image && (
//         <div className="project-image">
//           <img src={project.image} alt={project.title} />
//         </div>
//       )}
      
//       <div className="project-content">
//         <div className="project-header">
//           <h3 className="project-title">{project.title}</h3>
//           {project.client && <span className="project-client">Client: {project.client}</span>}
//           <span className="project-type">{project.type}</span>
//         </div>

//         <p className="project-description">{project.description}</p>

//         <div className="project-features">
//           <h4>Key Features:</h4>
//           <ul>
//             {project.features.map((feature, index) => (
//               <li key={index}>{feature}</li>
//             ))}
//           </ul>
//         </div>

//         <div className="project-tech">
//           {project.technologies.map((tech, index) => (
//             <span key={index} className="tech-tag">{tech}</span>
//           ))}
//         </div>

//         <div className="project-links">
//           <a 
//             href={project.github} 
//             target="_blank" 
//             rel="noopener noreferrer"
//             className="project-link"
//           >
//             <FaGithub /> Documentation
//           </a>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProjectCard;








import { FaGithub } from 'react-icons/fa';
import { useState } from 'react';
import './ProjectCard.css';

const ProjectCard = ({ project }) => {
  const [showFeatures, setShowFeatures] = useState(false);

  return (
    <>
      <div className="project-card" onClick={() => setShowFeatures(true)}>
        {/* Project Image */}
        {project.image && (
          <div className="project-image">
            <img src={project.image} alt={project.title} />
          </div>
        )}
        
        <div className="project-content">
          <div className="project-header">
            <h3 className="project-title">{project.title}</h3>
            {project.client && <span className="project-client">Client: {project.client}</span>}
            <span className="project-type">{project.type}</span>
          </div>

          <p className="project-description">{project.description}</p>

          <div className="project-tech">
            {project.technologies.map((tech, index) => (
              <span key={index} className="tech-tag">{tech}</span>
            ))}
          </div>

          <div className="project-actions">
            <button 
              className="view-features-btn"
              onClick={(e) => {
                e.stopPropagation();
                setShowFeatures(true);
              }}
            >
              View Key Features
            </button>
            <a 
              href={project.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="project-link"
              onClick={(e) => e.stopPropagation()}
            >
              <FaGithub /> Documentation
            </a>
          </div>
        </div>
      </div>

      {/* Features Modal */}
      {showFeatures && (
        <div className="features-modal" onClick={() => setShowFeatures(false)}>
          <div className="features-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setShowFeatures(false)}>×</button>
            
            <h3>{project.title}</h3>
            {project.client && <p className="modal-client">Client: {project.client}</p>}
            
            <div className="modal-features">
              <h4>Key Features:</h4>
              <ul>
                {project.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>

            <div className="modal-tech">
              <h4>Technologies:</h4>
              <div className="tech-tags">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>

            <div className="modal-actions">
              <a 
                href={project.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="modal-link"
              >
                <FaGithub /> View Documentation
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProjectCard;