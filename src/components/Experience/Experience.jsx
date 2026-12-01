import React from "react";
import { experiences } from "../Constansts/constants.js";
import "./Experience.css";

const Experience = () => {
  return (
    <section id="experience" className="experience-section py-5">
      <div className="container">
        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold text-white">EXPERIENCE</h2>

          <div className="heading-line mx-auto"></div>

          <p className="text-secondary mt-3 fs-5">
            A collection of my work experience and professional journey.
          </p>
        </div>

        {/* Timeline */}

        <div className="timeline">
          {experiences.map((experience) => (
            <div className="timeline-item" key={experience.id}>
              {/* Circle */}

              <div className="timeline-icon">
                <img
                  src={experience.img}
                  alt={experience.company}
                  className="img-fluid rounded-circle"
                />
              </div>

              {/* Card */}

              <div className="card experience-card">
                <div className="card-body">
                  <div className="d-flex align-items-center mb-3">
                    <img
                      src={experience.img}
                      alt={experience.company}
                      className="company-logo"
                    />

                    <div className="ms-3">
                      <h4 className="text-white mb-1">{experience.role}</h4>

                      <h6 className="text-secondary mb-1">
                        {experience.company}
                      </h6>

                      <p className="experience-date mb-0">
                        <i className="bi bi-calendar3 me-2"></i>
                        {experience.date}
                      </p>
                    </div>
                  </div>

                  <p className="text-secondary">{experience.desc}</p>

                  <h6 className="text-white mt-4">Skills</h6>

                  <div className="d-flex flex-wrap gap-2 mt-2">
                    {experience.skills.map((skill, index) => (
                      <span className="badge skill-badge" key={index}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;