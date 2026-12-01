import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Contact.css";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_jwd57ed",
        "template_u5elr3f",
        form.current,
        "l9Uam4cCRJwuuM8Af",
      )
      .then(() => {
        toast.success("Message sent successfully ✅");
        form.current.reset();
      })
      .catch(() => {
        toast.error("Failed to send message ❌");
      });
  };

  return (
    <section id="contact" className="contact-section">
      <ToastContainer theme="dark" />

      <div className="container">
        {/* Heading */}

        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold text-white">CONTACT</h2>

          <div className="heading-line mx-auto"></div>

          <p className="text-secondary mt-3 fs-5">
            I'd love to hear from you. Feel free to contact me anytime.
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-8">
            <div className="card contact-card">
              <div className="card-body p-4">
                <h3 className="text-center text-white mb-4">
                  Connect With Me 🚀
                </h3>

                <form ref={form} onSubmit={sendEmail}>
                  <div className="mb-3">
                    <input
                      type="email"
                      name="user_email"
                      className="form-control custom-input"
                      placeholder="Your Email"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="text"
                      name="user_name"
                      className="form-control custom-input"
                      placeholder="Your Name"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="text"
                      name="subject"
                      className="form-control custom-input"
                      placeholder="Subject"
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <textarea
                      rows="5"
                      name="message"
                      className="form-control custom-input"
                      placeholder="Message"
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="btn contact-btn w-100">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;