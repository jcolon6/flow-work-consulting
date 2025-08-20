import "./App.css";
import { FaLinkedin } from "react-icons/fa"; // LinkedIn icon

export default function App() {
  const year = new Date().getFullYear();

  return (
    <main className="container">
      {/* Header / Hero */}
      <header className="header" role="banner">
        <h1>Flow Work Consulting, LLC</h1>
        <p className="slogan">Working for a better tomorrow</p>
        <p className="tag">
          Consulting • Innovation • Agility • Human-Centered Design
        </p>

        <nav className="nav" aria-label="Primary">
          <a href="#purpose">Purpose</a>
          <a href="#mission">Mission</a>
          <a href="#vision">Vision</a>
          <a href="#values">Values</a>
          <a href="#contact">Contact</a>
        </nav>

        <p className="hero">
          Forging new paths through innovation and creativity to create a better tomorrow.
        </p>
      </header>

      {/* Purpose */}
      <section id="purpose" className="card full" aria-labelledby="purpose-title">
        <h2 id="purpose-title">Purpose</h2>
        <p>
          To forge new paths through innovation and creativity to create a better tomorrow.
        </p>
      </section>

      {/* Mission + Vision */}
      <section className="grid" aria-label="Mission and Vision">
        <article id="mission" className="card" aria-labelledby="mission-title">
          <h2 id="mission-title">Mission</h2>
          <p>
            Enabling our customers to think outside the box, embrace agility, and thrive in an ever-evolving landscape.
          </p>
        </article>

        <article id="vision" className="card" aria-labelledby="vision-title">
          <h2 id="vision-title">Vision</h2>
          <p>
            A world united for the greater good, where human connections flourish and sustainable solutions harmonize with nature.
          </p>
        </article>
      </section>

      {/* Values */}
      <section id="values" className="card full" aria-labelledby="values-title">
        <h2 id="values-title">Our Company Values</h2>
        <ul className="values">
          <li>
            <strong>Human-Centered Design:</strong> We put people at the heart of everything we do, understanding their needs and experiences to create inclusive solutions. We believe in genuine connections and empathy.
          </li>
          <li>
            <strong>Collaboration and Empowerment:</strong> We believe in working together, empowering everyone to contribute their unique perspectives. We foster a culture of trust, respect, and open communication.
          </li>
          <li>
            <strong>Technology for Meaningful Connections:</strong> We use technology to bring people closer, enabling authentic human interactions and fostering a sense of belonging and community.
          </li>
          <li>
            <strong>Customer-Centricity:</strong> We listen, engage, and tailor our solutions to meet our customers' unique needs, creating exceptional experiences that prioritize human connections.
          </li>
          <li>
            <strong>Transformative Experiences:</strong> We aim to create memorable moments that inspire and connect people on a deeper level. Our goal is to make a lasting impact through experiences that matter.
          </li>
          <li>
            <strong>Sustainability and Care:</strong> We care about people and the planet. We promote sustainable practices that prioritize well-being and nurture a more caring world for future generations.
          </li>
          <li>
            <strong>Context, Knowledge, and Education:</strong> We believe in continuous learning and providing accessible resources. We equip individuals with the skills to navigate diverse perspectives and foster better human interactions.
          </li>
        </ul>
        <p className="values-footnote">
          By embracing these values, we create an environment that values people, fosters collaboration, uses technology for meaningful connections, and promotes sustainable and caring practices. Our goal is to make a positive impact and empower individuals through better human interactions.
        </p>
      </section>

      {/* Contact */}
      <section id="contact" className="card full" aria-labelledby="contact-title">
        <h2 id="contact-title">Contact</h2>
        <p>
          Email:{" "}
          <a href="mailto:jcolon@flowworkconsulting.com">
            jcolon@flowworkconsulting.com
          </a>
        </p>
        <p>
          Connect on LinkedIn:{" "}
          <a
            className="linkedin"
            href="https://www.linkedin.com/in/francisco-colon-mba-cspo-csm-eit-62467132"
            target="_blank"
            rel="noreferrer"
            aria-label="Visit Francisco Colón’s LinkedIn profile"
          >
            <FaLinkedin size={22} aria-hidden="true" />
            <span className="linkedin-text">
              linkedin.com/in/francisco-colon-mba-cspo-csm-eit-62467132
            </span>
          </a>
        </p>
        <a className="cta" href="mailto:jcolon@flowworkconsulting.com">
          Book a 20-min intro call
        </a>
      </section>

      <footer className="footer" role="contentinfo">
        © {year} Flow Work Consulting, LLC. All rights reserved.
      </footer>
    </main>
  );
}
