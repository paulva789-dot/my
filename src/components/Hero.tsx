import profile from "../assets/profile-tiktok.jpg";
import Typing from "./Typing";
import Terrain from "./Terrain";
import { portfolioData } from "../data/portfoliodata";

function Hero() {
  return (
    <section className="hero">
      <Terrain />

      <div className="hero-left">
        <h1>
          <span className="hero-greeting">Hi, I&apos;m</span>
          <span>{portfolioData.name}</span>
        </h1>

        <h3>
          <Typing />
        </h3>

        <p className="hero-text">{portfolioData.tagline}</p>

        <div className="hero-buttons">
          <a href="#projects" className="btn-primary">
            View Projects
          </a>
          <a href="#contact" className="btn-secondary">
            Hire Me
          </a>
        </div>
      </div>

      <div className="hero-right">
        <div className="hero-photo-frame">
          <img src={profile} alt={portfolioData.name} />
          <span className="hero-photo-badge">
            <span className="hero-photo-dot" />
            Available for work
          </span>
        </div>
      </div>

      <dl className="hero-margin">
        <div>
          <dt>Based in</dt>
          <dd>Buea, Cameroon</dd>
        </div>
        <div>
          <dt>Focus</dt>
          <dd>Web, mobile and software systems</dd>
        </div>
        <div>
          <dt>Open to</dt>
          <dd>Internships, freelance and team projects</dd>
        </div>
      </dl>
    </section>
  );
}

export default Hero;
