import React from "react";
import { education } from "../Constansts/constants.js";
import "./Education.css";

const Education = () => {
  return (
    <section id="education" className="education-section py-5">
      <div className="container">
        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold text-white">EDUCATION</h2>

          <div className="heading-line mx-auto"></div>

          <p className="text-secondary mt-3 fs-5">
            My education has been a journey of learning and development. Here
            are the details of my academic background.
          </p>
        </div>

        {/* Timeline */}

        <div className="timeline">
          {education.map((edu) => (
            <div className="timeline-item" key={edu.id}>
              {/* Timeline Icon */}

              <div className="timeline-icon">
                <img
                  src={edu.img}
                  alt={edu.school}
                  className="img-fluid rounded-circle"
                />
              </div>

              {/* Card */}

              <div className="card education-card">
                <div className="card-body">
                  <div className="d-flex align-items-center mb-3">
                    <img
                      src={edu.img}
                      alt={edu.school}
                      className="school-logo"
                    />

                    <div className="ms-3">
                      <h4 className="text-white mb-1">{edu.degree}</h4>

                      <h6 className="text-secondary mb-1">{edu.school}</h6>

                      <small className="text-muted">{edu.date}</small>
                    </div>
                  </div>

                  <h6 className="text-light">
                    Grade :<span className="text-info ms-2">{edu.grade}</span>
                  </h6>

                  <p className="text-secondary mt-3">{edu.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;