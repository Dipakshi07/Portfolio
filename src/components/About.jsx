import React from "react";
import "./About.css";

const About = () => { 
  return (
    <section className="about" id="about">
      <h2 className="about-title">About Me</h2>

      <p className="about-text">
          Hello , I’m
        <span> Dipakshi Ojha </span>
          a <span>MERN Full Stack Developer</span> who loves building
        <span> scalable</span>, <span>performant</span> and
        <span> user-centric</span> web applications.
        <br />
        From crafting clean React interfaces to designing powerful Node & MongoDB
        backends — I turn ideas into production-ready products.
      </p>

      <div className="about-tags">
        <span>HTML</span>
        <span>CSS</span>
        <span>JavaScript</span>
        <span>Tailwind CSS</span>
        <span>MongoDB</span>
        <span>Express</span>
        <span>React</span>
        <span>Node.js</span>
      </div>
    </section>
  );
};

export default About;
