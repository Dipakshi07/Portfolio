import React from "react";
import "./Education.css";

const educationData = [
  {
    degree: "Masters in Computer Science",
    institute: "Ram Manohar Lohia Avadh University",
    duration: "2025 - 2027",
  },
  {
    degree: "Graduation [B.Sc]",
    institute: "University of Allahabad",
    duration: "2021 - 2024",
  },
  {
    degree: "Senior Secondary",
    institute: "DAV Public School, Robertsganj, Sonbhadra",
    duration: "2021",
  },
];

const Education = () => {
  return (
    <section className="education" id="education">
      <h2 className="education-title">Education</h2>
      <div className="education-timeline">
        {educationData.map((edu, index) => (
          <div key={index} className="education-card">
            <div className="education-dot"></div>
            <div className="education-content">
              <h3>{edu.degree}</h3>
              <span className="institute">{edu.institute}</span>
              <span className="duration">{edu.duration}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
