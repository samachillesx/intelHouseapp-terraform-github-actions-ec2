import { useState } from "react";
import "./App.css";

const projects = [
  { name: "Appit", category: "App Design", type: "social" },
  { name: "Algnite", category: "Website Design", type: "dashboard" },
  { name: "Pix", category: "App Design", type: "creative" },
  { name: "Maxer", category: "Website Design", type: "business" },
];

const clients = [
  "Lumina",
  "Vortex",
  "Velocity",
  "Synergy",
  "Enigma",
  "Spectrum",
];

function App() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main>
      <section className="hero" id="home">
        <div className="stars" />
        <div className="planet-glow" />
        <div className="planet-arc" />

        <header className="navbar">
          <a href="#home" className="brand">
            <span>A</span>rise<sup>UI</sup>
          </a>

          <nav>
            {["Home", "About", "Services", "Features", "Pricing", "Works"].map(
              (item) => (
                <a
                  href={`#${item.toLowerCase()}`}
                  key={item}
                  className={item === "Home" ? "active" : ""}
                >
                  {item}
                </a>
              )
            )}
          </nav>

          <a href="#contact" className="contact-button">
            <span>☎</span> Contact Us
          </a>
        </header>

        <div className="hero-content">
          <a href="#works" className="announcement">
            We Design Tech Websites users Love, investors can't resist
            <span>→</span>
          </a>

          <h1>
            Design that drives
            <br />
            real business growth
          </h1>

          <p>
            Transforming brands with innovative and captivating web solutions.
          </p>

          <a href="#works" className="primary-button">
            Explore Our Work
          </a>

          <div className="availability">
            <span className="green-dot" />
            Available for Projects
          </div>
        </div>

        <div className="portfolio" id="works">
          {projects.map((project) => (
            <article className="project-item" key={project.name}>
              <div className={`project-preview ${project.type}`}>
                <div className="preview-top">
                  <strong>{project.name}</strong>
                  <span>☰</span>
                </div>

                {project.type === "dashboard" ? (
                  <div className="dashboard-preview">
                    <h2>Plan and navigate from idea to launch.</h2>
                    <p>
                      Create a clear roadmap, track progress, and guide your
                      project from idea to successful launch.
                    </p>
                    <div className="dashboard-window">
                      <div>Overview Projects Tasks</div>
                      <hr />
                      <span>◉ Website redesign</span>
                      <span>◉ Product development</span>
                      <span>◉ Marketing campaign</span>
                      <span>◉ Launch preparation</span>
                    </div>
                  </div>
                ) : project.type === "social" ? (
                  <div className="social-preview">
                    <small>Connect with your community</small>
                    <h2>Connect, Share, and Grow with Appit Social</h2>
                    <p>Build meaningful connections and share your passions.</p>
                    <span className="preview-cta">Download App</span>
                  </div>
                ) : project.type === "creative" ? (
                  <div className="creative-preview">
                    <small>DESIGN YOUR FUTURE</small>
                    <h2>Revitalize Your Digital Impact</h2>
                    <p>Boundless creativity. Meaningful experiences.</p>
                    <span className="preview-cta">Let's Work Together</span>
                    <div className="stats">
                      <strong>60+<small>Projects</small></strong>
                      <strong>20+<small>Customers</small></strong>
                    </div>
                  </div>
                ) : (
                  <div className="business-preview">
                    <small>BUILD YOUR NEXT BIG IDEA</small>
                    <h2>Plan and navigate your ideas to launch.</h2>
                    <div className="dashboard-window">
                      <span>Business Overview</span>
                      <span>Project management</span>
                      <span>Growth analytics</span>
                    </div>
                  </div>
                )}
              </div>

              <p className="project-caption">
                {project.category} - {project.name}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="trust-section" id="about">
        <div className="rating">
          <div className="stars-rating">★★★★★</div>
          <p>4.9/5 From 3,602 Customers</p>
        </div>

        <div className="client-logos">
          {clients.map((client, index) => (
            <span key={client}>
              <b>{["◈", "◉", "◎", "❯", "✳", "◉"][index]}</b>
              {client}
            </span>
          ))}
        </div>
      </section>

      <section className="services-section" id="services">
        <span className="section-label">WHAT WE DO</span>
        <h2>Digital experiences built for growth.</h2>
        <div className="service-grid">
          <article id="features">
            <span>01</span>
            <h3>Brand & Product Design</h3>
            <p>Distinctive identities and intuitive digital experiences.</p>
          </article>
          <article id="pricing">
            <span>02</span>
            <h3>Web Development</h3>
            <p>Modern, responsive websites built for real businesses.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Digital Innovation</h3>
            <p>Technology and creative solutions that move businesses forward.</p>
          </article>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div>
          <span className="section-label">LET'S TALK</span>
          <h2>Have a project in mind?</h2>
          <p>Tell us a little about what you want to build.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="Your name" required />
          <input
            name="email"
            type="email"
            placeholder="Your email address"
            required
          />
          <textarea
            name="message"
            placeholder="Tell us about your project"
            required
          />
          <button className="primary-button" type="submit">
            Send Enquiry
          </button>
          {submitted && (
            <p className="form-notice">
              Frontend validation completed. API and database submission
              will be connected in a later stage.
            </p>
          )}
        </form>
      </section>

      <footer>
        <a href="#home" className="brand">
          <span>A</span>rise<sup>UI</sup>
        </a>
        <p>© 2026 Arise UI. All rights reserved.</p>
      </footer>
    </main>
  );
}

export default App;