import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageTransition from "../components/PageTransition";
import {
  FaBolt,
  FaLightbulb,
  FaUsers,
  FaCheckCircle,
  FaCode,
  FaMobileAlt,
  FaPaintBrush,
  FaLaptopCode,
} from "react-icons/fa";
import { useDocumentTitle } from "../utils/useDocumentTitle";

function Services() {
  useDocumentTitle("Services");

  return (
    <PageTransition>
      <Navbar />

      <section className="page">
        <h1>My services</h1>
        <p className="section-text">
          I help clients turn ideas into polished digital products through
          thoughtful web development, mobile apps, UI/UX design, and modern
          software engineering practices.
        </p>

        <div className="services-grid">
          <div className="service-card">
            <FaCode />
            <h3>Web development</h3>
            <p>
              I build responsive, modern websites with clean structure, strong
              user experience, and scalable front-end architecture.
            </p>
          </div>

          <div className="service-card">
            <FaMobileAlt />
            <h3>Mobile development</h3>
            <p>
              I develop Flutter-based mobile applications focused on usability,
              performance, and smooth interaction across devices.
            </p>
          </div>

          <div className="service-card">
            <FaPaintBrush />
            <h3>UI/UX design</h3>
            <p>
              I create elegant interfaces with intuitive layouts, strong visual
              hierarchy, and a user-centered experience.
            </p>
          </div>

          <div className="service-card">
            <FaLaptopCode />
            <h3>Software engineering</h3>
            <p>
              I support software projects from planning to implementation with
              organized logic, maintainable code, and practical problem-solving.
            </p>
          </div>
        </div>

        <section>
          <h2>Why work with me?</h2>
          <div className="services-grid">
            <div className="service-card">
              <FaBolt />
              <h3>Fast learner</h3>
              <p>I quickly adapt to new tools, frameworks, and challenges.</p>
            </div>

            <div className="service-card">
              <FaLightbulb />
              <h3>Creative</h3>
              <p>I focus on simple, modern, and user-friendly solutions.</p>
            </div>

            <div className="service-card">
              <FaUsers />
              <h3>Team player</h3>
              <p>I collaborate well, communicate clearly, and support shared goals.</p>
            </div>

            <div className="service-card">
              <FaCheckCircle />
              <h3>Reliable</h3>
              <p>I deliver quality work with attention to detail and consistency.</p>
            </div>
          </div>
        </section>
      </section>

      <Footer />
    </PageTransition>
  );
}

export default Services;