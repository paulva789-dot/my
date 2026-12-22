import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import PageTransition from "../components/PageTransition";
import { portfolioData } from "../data/portfoliodata";
import projects from "../data/projects";
import services from "../data/services";
import experience from "../data/experience";
import { skillSections } from "../data/skills";
import posts from "../data/posts";
import PostCard from "../components/PostCard";
import { useDocumentTitle } from "../utils/useDocumentTitle";

function Home() {
  useDocumentTitle();

  const featuredSkills = [
    ...skillSections.programming.slice(0, 4),
    ...skillSections.tools.slice(0, 4),
  ];

  return (
    <PageTransition>
      <Navbar />
      <Hero />

      <section id="about" className="home-section home-about">
        <div className="home-section-heading">
          <h2>About</h2>
          <p>
            I build polished interfaces and thoughtful digital products that feel
            simple, clear, and memorable.
          </p>
        </div>

        <div className="home-card home-highlight-card">
          <h3>What I bring</h3>
          <p>{portfolioData.aboutPreview}</p>
          <div className="home-actions">
            <Link to="/about" className="btn-primary">
              Read more
            </Link>
            <a href="#contact" className="btn-secondary">
              Let’s talk
            </a>
          </div>
        </div>
      </section>

      <section id="skills" className="home-section">
        <div className="home-section-heading">
          <h2>Skills</h2>
          <p>Core strengths and growing expertise.</p>
        </div>

        <div className="home-grid">
          {featuredSkills.map((skill) => (
            <div className="home-card" key={skill.name}>
              <h3>{skill.name}</h3>
              <p>{skill.description ?? "Focused on practical, modern development."}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="home-section">
        <div className="home-section-heading">
          <h2>Projects</h2>
          <p>Selected work that blends creativity with function.</p>
        </div>

        <div className="home-grid">
          {projects.slice(0, 3).map((project) => (
            <article className="home-card" key={project.title}>
              <img src={project.image} alt={project.title} />
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="home-section">
        <div className="home-section-heading">
          <h2>Experience</h2>
          <p>Growth through real projects and practical learning.</p>
        </div>

        <div className="home-experience-list">
          {experience.map((item) => (
            <div className="home-card" key={item.title}>
              <h3>{item.title}</h3>
              <p className="home-meta">{item.subtitle}</p>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="blog" className="home-section">
        <div className="home-section-heading">
          <h2>Latest writing</h2>
          <p>Notes on back ends, interfaces and what I learn along the way.</p>
        </div>

        <div className="blog-grid">
          {posts.slice(0, 3).map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>

        <div className="home-actions">
          <Link to="/blog" className="btn-secondary">
            All posts
          </Link>
        </div>
      </section>

      <section id="services" className="home-section">
        <div className="home-section-heading">
          <h2>Services</h2>
          <p>Support for elegant websites and digital products.</p>
        </div>

        <div className="home-grid">
          {services.map((service) => (
            <div className="home-card" key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="home-section home-contact">
        <div className="home-card home-contact-card">
          <h2>Ready to bring your next idea to life?</h2>
          <p>
            Let’s discuss your project, your goals, and how I can help shape a
            strong experience for your audience.
          </p>
          <div className="home-actions">
            <Link to="/contact" className="btn-primary">
              Go to contact page
            </Link>
            <a href="mailto:pauloeloundou@icloud.com" className="btn-secondary">
              Email me
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </PageTransition>
  );
}

export default Home;