import ReactTypingEffect from "react-typing-effect";
import Tilt from "react-parallax-tilt";
import profileImage from "../../assets/myProfile.jpeg";
import "./About.css";

const About = () => {
  return (
    <section id="about" className="about-section d-flex align-items-center">
      <div className="container">
        <div className="row align-items-center gy-5">
          {/* Left Content */}
          <div className="col-md-6 text-center text-md-start order-2 order-md-1">
            <p className="text-secondary fs-5 mb-2">Hi, I'm</p>

            <h1 className="display-3 fw-bold text-white">
              Chetan <span className="gradient-text">Bhosale</span>
            </h1>

            <h3 className="mt-4 fw-semibold text-white">
              I'm a{" "}
              <ReactTypingEffect
                text={[
                  "Full Stack Developer",
                  "MERN Stack Developer",
                  "React.js / Next.js Developer",
                ]}
                speed={100}
                eraseSpeed={60}
                typingDelay={500}
                eraseDelay={1800}
                className="typing-text"
              />
            </h3>

            <p className="text-secondary mt-4 fs-5 about-description">
              Passionate Full Stack Developer with 3+ years of experience
              building responsive, scalable and high-performance web
              applications using the MERN Stack. I love creating modern,
              user-friendly interfaces with clean and maintainable code.
            </p>

            <div className="mt-5 d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-md-start">
              <a
                href="https://drive.google.com/drive/folders/1gC9MMiySPg6GTFSybAKaC3eyDjCn2oxe?usp=drive_link"
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary px-4 py-3 fw-semibold resume-btn"
              >
                Download CV
              </a>

              <a
                href="#contact"
                className="btn btn-outline-light px-4 py-3 fw-semibold"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* Right Image */}

          <div className="col-lg-6 text-center order-1 order-lg-2">
            <Tilt
              tiltMaxAngleX={12}
              tiltMaxAngleY={12}
              perspective={1200}
              transitionSpeed={1200}
              scale={1.03}
            >
              <div className="profile-wrapper mx-auto">
                <div className="profile-glow"></div>

                <img
                  src={profileImage}
                  alt="Manoj Bhosale"
                  className="img-fluid rounded-circle profile-image"
                />
              </div>
            </Tilt>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;