import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <h2 className="contact-title">
          Contact <span className="highlight">Me</span>
        </h2>
        <p className="contact-subtitle">Reach out via email</p>

        <a
          href="mailto:dipakshiojha07@gmail.com"
          className="email-link"
        >
          dipakshiojha07@gmail.com
        </a>
      </div>
    </section>
  );
};

export default Contact;
