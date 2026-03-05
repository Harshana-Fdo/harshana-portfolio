import React from "react";
import "./App.css";

function App() {
  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">HF</h2>
        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>


      {/* HERO */}
      <header className="hero">
        <h1>Harshana Fernando</h1>
        <p>Software Engineer | BSc (Hons) Graduate</p>

        <div className="contact">
          <span>📍 Wennappuwa</span>
          <span>📧 hrshnfernando@gmail.com</span>
          <span>📞 +94 772369294</span>
        </div>

        <div className="hero-buttons">
          <a className="btn" href="https://github.com/Harshana-Fdo">GitHub</a>
          <a className="btn" href="https://www.linkedin.com/in/harshana-fernando-3902ab349/">LinkedIn</a>
        </div>
      </header>


      {/* ABOUT */}
      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          Passionate Software Engineer with strong skills in Java, web
          development, and machine learning. Experienced in building
          full-stack applications using React, Spring Boot, Python and MySQL.
          Interested in solving real-world problems through scalable
          and efficient software solutions.
        </p>
      </section>


      {/* SKILLS */}
      <section id="skills" className="section">
        <h2>Technical Skills</h2>

        <div className="skills-grid">
          <div className="skill-card">Java</div>
          <div className="skill-card">Python</div>
          <div className="skill-card">JavaScript</div>
          <div className="skill-card">React</div>
          <div className="skill-card">Spring Boot</div>
          <div className="skill-card">FastAPI</div>
          <div className="skill-card">MySQL</div>
          <div className="skill-card">PHP</div>
          <div className="skill-card">GitHub</div>
          <div className="skill-card">VS Code</div>
        </div>
      </section>


      {/* EXPERIENCE */}
      <section className="section">
        <h2>Work Experience</h2>

        <div className="card">
          <h3>Web Application Development</h3>
          <p>
            Developed and maintained responsive web applications using
            modern technologies. Designed user-friendly interfaces and
            collaborated with teams to build scalable web solutions.
            Performed testing and debugging to ensure high performance
            and reliability.
          </p>
        </div>
      </section>


      {/* PROJECTS */}
      <section id="projects" className="section">
        <h2>Featured Projects</h2>

        <div className="project-grid">

          <div className="project-card">
            <h3>AI Powered Recommendation System</h3>
            <p>
              RAG powered laptop and mobile discovery platform with
              Google login, maps integration and full stack architecture.
            </p>
          </div>

          <div className="project-card">
            <h3>Credit Card Churn Prediction</h3>
            <p>
              Machine learning model predicting customer churn using
              Random Forest with EDA and feature engineering.
            </p>
          </div>

          <div className="project-card">
            <h3>MegaCity Cab Service</h3>
            <p>
              Web application managing rides, drivers and vehicles
              to streamline cab service operations.
            </p>
          </div>

          <div className="project-card">
            <h3>Fix It Lanka</h3>
            <p>
              Platform enabling citizens to report water board issues
              geographically using Google Maps.
            </p>
          </div>

        </div>
      </section>


      {/* EDUCATION */}
      <section className="section">
        <h2>Education</h2>

        <ul className="education">
          <li>BSc (Hons) Software Engineering – Cardiff Metropolitan University</li>
          <li>Higher Diploma in Computing & Software Engineering – Cardiff Metropolitan University</li>
          <li>Python Foundation Certificate – BCI</li>
        </ul>
      </section>


      {/* CONTACT */}
      <section id="contact" className="section">
        <h2>Contact</h2>

        <p>Email: hrshnfernando@gmail.com</p>
        <p>Phone: +94 772369294</p>
        <p>Location: Wennappuwa, Sri Lanka</p>
      </section>


      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 Harshana Fernando | Software Engineer</p>
      </footer>

    </div>
  );
}

export default App;