import React from "react";
import "./App.css";

function App() {
  return (
    <div className="portfolio">
      {/* ===== Navbar ===== */}
      <nav className="navbar">
        <h1 className="logo">Portfolio</h1>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#contact">Contact</a></li>
          <li><a href="#profiles">Profiles</a></li>
        </ul>
      </nav>

      {/* ===== Home Section ===== */}
      <section id="home" className="home">
        <div className="home-content">
          <h2>Hi, I'm <span className="name">Nakkala Ramya</span></h2>

          {/* Scrolling Roles */}
          <h3 className="scroll-text">
            <span>Full Stack Developer</span>
            <span>Software Engineer</span>
            <span>Data Scientist</span>
          </h3>

          <p>
            I’m a passionate Software Engineer with hands-on experience in AI/ML and Web Development,
            skilled in Python, Django, and React. I love building intelligent and scalable web solutions
            that connect creativity with technology.
          </p>
        </div>

        {/* Centered Resume Button */}
        <div className="resume-btn">
          <a
            href="https://drive.google.com/file/d/1h7NMiCugMkbWum-f6UzaqO0TBPBmMjnC/view?usp=drive_link" // replace with your resume link
            target="_blank"
            rel="noopener noreferrer"
          >
            View Resume
          </a>
        </div>
      </section>

      {/* ===== About Me Section ===== */}
      <section id="about" className="about">
        <h2>About Me</h2>
        <ul>
          <li>🎓 Bachelor’s in Computer Science and Engineering, passionate about tech and innovation.</li>
          <li>💻 Software Engineer skilled in Python, Django, React, and SQL.</li>
          <li>🤖 Experienced in AI/ML model building, data pipelines, and automation.</li>
          <li>🌐 Enthusiastic about developing scalable and user-friendly web applications.</li>
          <li>🚀 Always exploring new tools, trends, and technologies to enhance my skills.</li>
          <li>🎨 Love creating clean, intuitive interfaces that merge design with functionality.</li>
          <li>🌱 Outside coding, I enjoy nature walks and learning something new every day.</li>
        </ul>
      </section>

      <section id="projects" className="projects-section">
  <h2 className="projects-title">Projects</h2>

  <div className="projects-container">
    {/* Project 1: Web Phishing Detection */}
    <div className="project-card">
      <img
        src="https://cdn-icons-png.flaticon.com/512/2731/2731820.png"
        alt="Web Phishing Detection"
        className="project-image"
      />
      <h3 className="project-name">Web Phishing Detection</h3>
      <p className="project-description">
        This project detects and prevents phishing websites that try to steal
        user information like passwords and credit card details. It analyzes URL
        patterns, website content, and domain features to classify sites as safe
        or phishing.
        <br /><br />
        Machine learning models such as Random Forest and SVM were trained on
        labeled URLs using features like HTTPS presence, domain age, and URL
        length. The final model provides real-time predictions to protect users
        from online threats.
      </p>
      <p className="skills">
        <strong>Skills:</strong> Python, Machine Learning, Data Preprocessing,
        Feature Engineering, Scikit-learn, Pandas, NumPy, Data Visualization
      </p>
      <a
        href="https://github.com/NakkalaRamya/Web-Phishing-Detection"
        target="_blank"
        rel="noopener noreferrer"
        className="project-link"
      >
        View on GitHub
      </a>
    </div>

    {/* Project 2: Smart Traffic Control System */}
    <div className="project-card">
      <img
        src="https://cdn-icons-png.flaticon.com/512/1073/1073113.png"
        alt="Smart Traffic Control System"
        className="project-image"
      />
      <h3 className="project-name">Smart Traffic Control System</h3>
      <p className="project-description">
        The Smart Traffic Control System enhances road safety and traffic
        management using computer vision and machine learning. It detects
        helmets, vehicles, speed, number plates, and traffic density in real time
        through cameras integrated with YOLOv3 and OpenCV.
        <br /><br />
        The system identifies rule violations such as riding without helmets or
        overspeeding, captures number plate details, and regulates traffic flow
        based on vehicle density — supporting smart city automation.
      </p>
      <p className="skills">
        <strong>Skills:</strong> Python, OpenCV, YOLOv3, SQL, Power BI
      </p>
      <a
        href="https://github.com/NakkalaRamya/Smart-Traffic-Control-System"
        target="_blank"
        rel="noopener noreferrer"
        className="project-link"
      >
        View on GitHub
      </a>
    </div>

    {/* Project 3: Weather App */}
    <div className="project-card">
      <img
        src="https://cdn-icons-png.flaticon.com/512/1163/1163661.png"
        alt="Weather App"
        className="project-image"
      />
      <h3 className="project-name">Weather Now</h3>
      <p className="project-description">
        The weather right now is pleasant with clear skies and bright sunshine.
        A gentle breeze makes the atmosphere comfortable, temperatures are
        moderate, and visibility is good. There’s no sign of rain, and the
        overall conditions are calm and stable — perfect for outdoor activities.
      </p>
      <p className="skills">
        <strong>Skills:</strong> HTML, CSS, React.js
      </p>
      <a
        href="https://github.com/NakkalaRamya/weather-app"
        target="_blank"
        rel="noopener noreferrer"
        className="project-link"
      >
        View on GitHub
      </a>
    </div>
  </div>
</section>

{/* Skills Section */}
<section id="skills" className="skills-section">
  <h2 className="skills-title">My Skills</h2>
  <div className="skills-grid">
    <div className="skill-card">Python</div>
    <div className="skill-card">SQL</div>
    <div className="skill-card">HTML5</div>
    <div className="skill-card">CSS3</div>
    <div className="skill-card">ReactJS</div>
    <div className="skill-card">NumPy</div>
    <div className="skill-card">Pandas</div>
    <div className="skill-card">Matplotlib</div>
    <div className="skill-card">Machine Learning</div>
    <div className="skill-card">Data Science</div>
    <div className="skill-card">Django</div>
    <div className="skill-card">Core Java</div>
    <div className="skill-card">OpenCV</div>
    <div className="skill-card">YOLOv3</div>
    <div className="skill-card">Git</div>
    <div className="skill-card">GitHub</div>
  </div>
</section>
{/* Contact Section */}
<section id="contact" className="contact-section">
  <h2 className="contact-title">Contact Me</h2>
  <h3 className="contact-subtitle">Let's connect!!</h3>

  <div className="contact-container">
    <form className="contact-form">
      <input type="text" placeholder="Nakkala Ramya" required />
      <input type="email" placeholder="nakklaramya2053@gmail.com" required />
      <textarea placeholder="Your message here" rows="4" required></textarea>
      <button type="submit" className="send-btn">Send</button>
    </form>

    <div className="contact-info">
      <p>
        Feel free to reach out if you'd like to discuss a project, explore collaboration opportunities, or simply say hello.<br />
        I'd be happy to connect!
      </p>
      <p className="email-info">
        <i className="fa fa-envelope"></i>
        <a href="mailto:nakklaramya2053@gmail.com"> nakklaramya2053@gmail.com</a>
      </p>
    </div>
  </div>
</section>
{/* Profiles Section */}
<section id="profiles" className="profiles-section">
  <h2 className="profiles-title">Profiles</h2>
  <p className="profiles-subtitle">Connect with me on professional platforms</p>

  <div className="profiles-container">
    <a
      href="https://github.com/NakkalaRamya"
      target="_blank"
      rel="noopener noreferrer"
      className="profile-card"
    >
      <i className="fa fa-github"></i>
      <span>GitHub</span>
    </a>

    <a
      href="https://www.linkedin.com/in/nakkala-ramya-20ar503/"
      target="_blank"
      rel="noopener noreferrer"
      className="profile-card"
    >
      <i className="fa fa-linkedin-square"></i>
      <span>LinkedIn</span>
    </a>
  </div>
</section>

    </div>
  );
}

export default App;
