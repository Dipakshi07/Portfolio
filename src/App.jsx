import React, { useState } from "react";
import Header from "./components/Header";
import About from "./components/About";
import Projects from "./components/Project";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import ThreeBackground from "./ThreeBackground"; // check file name capitalization
import Footer from "./components/Footer";

function App() {
  const [activeSection, setActiveSection] = useState("home"); // default: show all

  const handleSectionChange = (section) => {
    setActiveSection(section);
  };

  return (
    <div>
      <ThreeBackground />
      <Header onSectionChange={handleSectionChange} />

      {/* Show all sections by default */}
      {activeSection === "home" && (
        <>
          <About />
          <Projects />
          <Education />
          <Experience />
          <Contact />
          <Footer />
        </>
      )}

      {/* Show only selected section */}
      {activeSection === "about" && <About />}
      {activeSection === "projects" && <Projects />}
      {activeSection === "education" && <Education />}
      {activeSection === "experience" && <Experience />}
      {activeSection === "contact" && <Contact />}
    </div>
  );
}

export default App;
