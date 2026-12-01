import Tilt from "react-parallax-tilt";
import { SkillsInfo } from "../Constansts/constants.js";
import "./Skills.css";

const Skills = () => {
  return (
    <section id="skills" className="skills-section py-5">
      <div className="container">
        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold text-white">SKILLS</h2>
          <div className="heading-line mx-auto"></div>
          <p className="text-secondary mt-3 fs-5">
            A collection of my technical skills and expertise.
          </p>
        </div>

        {/* Skills Cards */}
        <div className="row g-4 justify-content-center">
          {SkillsInfo.map((category) => (
            <div className="col-lg-6 col-md-6" key={category.title}>
              <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8} scale={1.02}>
                <div className="card skill-card">
                  <div className="card-body d-flex flex-column">
                    <h3 className="text-center text-light mb-4">
                      {category.title}
                    </h3>

                    <div className="row g-3">
                      {category.skills.map((skill) => (
                        <div className="col-6 col-sm-4" key={skill.name}>
                          <div className="skill-item">
                            <img
                              src={skill.logo}
                              alt={skill.name}
                              className="skill-logo"
                            />

                            <small>{skill.name}</small>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Tilt>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;