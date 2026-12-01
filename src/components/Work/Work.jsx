import React, { useState } from "react";
import { projects } from "../Constansts/constants.js";
import "./Work.css";

const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleOpenModal = (project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  return (
    <section id="work" className="work-section">
      <div className="container-fluid work-container">
        {/* Section Title */}
        <div className="text-center mb-5">
          <h2 className="work-heading">PROJECTS</h2>
          <div className="work-heading-line"></div>

          <p className="work-subtitle">
            A showcase of the projects I have worked on, highlighting my skills
            and experience in various technologies
          </p>
        </div>

        {/* Projects Grid */}
        <div className="row g-4">
          {projects.map((project) => (
            <div className="col-12 col-md-6 col-lg-4" key={project.id}>
              <div
                className="project-card h-100"
                onClick={() => handleOpenModal(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleOpenModal(project);
                }}
              >
                <div className="project-image-wrapper">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-image"
                  />
                </div>

                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>

                  <p className="project-description">{project.description}</p>

                  <div className="project-tags">
                    {project.tags.map((tag, index) => (
                      <span className="project-tag" key={index}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div className="project-modal-overlay" onClick={handleCloseModal}>
          <div className="project-modal" onClick={(e) => e.stopPropagation()}>
            {/* Modal Header */}
            <div className="modal-header-custom">
              <button
                type="button"
                className="modal-close-btn"
                onClick={handleCloseModal}
                aria-label="Close modal"
              >
                &times;
              </button>
            </div>

            {/* Modal Body */}
            <div className="modal-body-custom">
              <div className="modal-image-wrapper">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="modal-project-image"
                />
              </div>

              <div className="modal-project-content">
                <h3 className="modal-project-title">{selectedProject.title}</h3>

                <p className="modal-project-description">
                  {selectedProject.description}
                </p>

                {/* Technologies */}
                <div className="modal-project-tags">
                  {selectedProject.tags.map((tag, index) => (
                    <span className="project-tag" key={index}>
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="row g-3 mt-3">
                  <div className="col-6">
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link-btn github-btn"
                    >
                      View Code
                    </a>
                  </div>

                  <div className="col-6">
                    <a
                      href={selectedProject.webapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link-btn live-btn"
                    >
                      View Live
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Work;