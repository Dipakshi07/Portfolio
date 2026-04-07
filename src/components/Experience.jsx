import React from "react";
import "./Experience.css";

const experienceData = [
  {
    role: "Full Stack Web Development Intern",
    company: "TechDreamity",
    duration: "July 2025 - November 2025",
    description:
      "Worked on full stack projects using MERN stack, building responsive web applications, implementing APIs, and collaborating with the team to deliver production-ready features.Integrated database using MongoDB and ensured seamless user experience across devices.",
  },
];

const Experience = () => {
  return (
    <section className="experience" id="experience">
      <h2 className="experience-title">Experience</h2>
      <div className="experience-timeline">
        {experienceData.map((exp, index) => (
          <div key={index} className="experience-card">
            <div className="experience-dot"></div>
            <div className="experience-content">
              <h3>{exp.role}</h3>
              <span className="company">{exp.company}</span>
              <span className="duration">{exp.duration}</span>
              <p className="description">{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
