import React from "react";

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="content">
        <h2>Projects</h2>
        <div className="project">
          <h3>Project 1 - CSC124 Programming Languages</h3>
          <p>Tic-Tac-Toe Mobile App using Android Studio</p>
          <img src="/ttt1.png" className="ttt1" alt="Tic Tac Toe 1" />
          <img src="/ttt2.png" className="ttt2" alt="Tic Tac Toe 2" />
        </div>
        <div className="project">
          <h3>Project 2 - CSC181 Software Engineering</h3>
          <p>KASABA Web App (Group Activity)</p>
          <img src="/kasaba.jpg" className="kasaba" alt="Kasaba" />
        </div>
      </div>
    </section>
  );
}

export default Projects;
