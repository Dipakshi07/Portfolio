import React from "react";
import "./Project.css";

const projectsData = [
  {
    title: "Todo App",
    description: "A To-Do List App is a productivity tool that allows users to manage daily tasks efficiently. Users can add, edit, delete, and mark tasks as complete, helping them stay organized and track their progress. It’s perfect for personal use, students, and professionals to boost productivity.",
    tech: ["React.js", "CSS", "JavaScript"],
    link: "#",
  },
  {
    title: "Tic Tac Toe Game",
    description: "Tic Tac Toe is a classic two-player game where players take turns marking spaces in a 3x3 grid with Xs and Os. The goal is to align three marks horizontally, vertically, or diagonally. This project demonstrates logic implementation, game state management, and user interaction, making it a fun and interactive way to practice front-end development and simple game algorithms.",
    tech: ["React.js", "CSS", "JavaScript"],
    link: "#",
  },
  {
    title: "E-Commerce Website",
    description: "An E-Commerce Website is an online platform where users can browse products, add them to a cart, and make purchases. Features often include product listings, search and filter options, user authentication, secure payment integration, and order tracking. Building an e-commerce site helps developers learn full-stack development, database management, and implementing secure transactions while creating a real-world application.",
    tech: ["React.js", "CSS", "React Router", "Context API"],
    link: "https://shop-ease-front-8tkg.vercel.app/",
  },
  {
    title: "Recipe Finder App",
    description: "A Recipe Finder App helps users discover recipes based on ingredients they have or specific cuisines they like. Users can search, filter, and view detailed recipes, including cooking steps, preparation time, and nutritional information. Advanced features may include saving favorite recipes, generating shopping lists, or integrating with APIs. It’s a practical project for learning API integration and user interface design.",
    tech: ["React.js", "API", "CSS", "JavaScript"],
    link: "https://recipe-finder-react-5617.vercel.app/",
  },
];

const Project = () => {
  return (
    <section className="projects" id="projects">
      <h2 className="projects-title">My Projects</h2>
      <div className="projects-container">
        {projectsData.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tech">
                {project.tech.map((tech, i) => (
                  <span key={i}>{tech}</span>
                ))}
              </div>
              <a href={project.link} className="project-link" target="_blank">
                View Project
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Project;
