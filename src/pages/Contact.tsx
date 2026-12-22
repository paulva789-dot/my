import { type ChangeEvent, type FormEvent, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageTransition from "../components/PageTransition";
import { sendEmail } from "../utils/email";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaGithub,
  FaInstagram,
  FaTiktok,
  FaPaperPlane,
  FaBriefcase,
  FaLaptopCode,
  FaUsers,
  FaGlobe,
} from "react-icons/fa";
import { useDocumentTitle } from "../utils/useDocumentTitle";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type SubmitStatus = "idle" | "sending" | "success" | "error";

function Contact() {
  useDocumentTitle("Contact");
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    try {
      await sendEmail(formData);
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      console.error("Failed to send message:", error);
      setStatus("error");
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <PageTransition>
      <Navbar />

      <section className="page-banner">
        <h1>Let’s create something memorable.</h1>
        <p>
          From polished landing pages to meaningful digital experiences, I’d love
          to hear about your next idea.
        </p>
      </section>

      <section className="contact-hero">
        <div className="contact-hero-copy">
          <h2>Ready to start your next project?</h2>
          <p>
            Share a little about your idea and I’ll help shape it into a clear,
            thoughtful experience with a strong visual direction.
          </p>
          <div className="contact-hero-actions">
            <a className="btn-primary" href="mailto:pauloeloundou@icloud.com">
              Say hello
            </a>
            <a
              className="btn-secondary"
              href="mailto:pauloeloundou@icloud.com?subject=Hello&body=Hi%20Paul%2C%0A%0AI%20found%20your%20portfolio%20and%20would%20like%20to%20talk."
            >
              Quick hello
            </a>
            <a className="btn-secondary" href="#contact-form">
              Send a message
            </a>
          </div>
        </div>
 
        <div className="contact-hero-card">
          <h3>What I can help with</h3>
          <ul>
            <li>Modern portfolio and product websites</li>
            <li>Front-end UI development and interaction design</li>
            <li>Creative landing pages and digital experiences</li>
          </ul>
          <p className="hero-note">I usually reply within 24 hours.</p>
        </div>
      </section>

      <section className="contact-page">
        <div className="contact-panel contact-info">
          <div className="contact-panel-heading">
            <h2>Let’s connect</h2>
            <p>
              I’m available for collaborations, internships, freelancing, and
              thoughtful team projects.
            </p>
          </div>

          <div className="contact-card">
            <FaEnvelope />
            <div>
              <h3>Email</h3>
              <p>pauloeloundou@icloud.com</p>
            </div>
          </div>

          <div className="contact-card">
            <FaMapMarkerAlt />
            <div>
              <h3>Location</h3>
              <p>Buea, Cameroon</p>
            </div>
          </div>

          <div className="contact-card">
            <FaGithub />
            <div>
              <h3>GitHub</h3>
              <p>github.com/paulva789-dot</p>
            </div>
          </div>

          <div className="contact-card">
            <FaInstagram />
            <div>
              <h3>Instagram</h3>
              <p>instagram.com/mfeguesale</p>
            </div>
          </div>

          <div className="contact-card">
            <FaTiktok />
            <div>
              <h3>TikTok</h3>
              <p>tiktok.com/@big.paulo19</p>
            </div>
          </div>

          <div className="social-links">
            <a href="https://github.com/paulva789-dot" target="_blank" rel="noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href="https://www.instagram.com/mfeguesale" target="_blank" rel="noreferrer" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="https://www.tiktok.com/@big.paulo19" target="_blank" rel="noreferrer" aria-label="TikTok">
              <FaTiktok />
            </a>
            <a href="mailto:pauloeloundou@icloud.com" aria-label="Email">
              <FaEnvelope />
            </a>
          </div>
        </div>

        <div className="contact-panel contact-form-card" id="contact-form">
          <div className="contact-panel-heading">
            <h2>Drop me a note</h2>
            <p>Your idea, question, or opportunity is always welcome.</p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="input-box">
              <input
                type="text"
                name="name"
                placeholder="Full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-box">
              <input
                type="email"
                name="email"
                placeholder="Email address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-box">
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-box">
              <textarea
                name="message"
                rows={8}
                placeholder="Write your message…"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>
            <button
              type="submit"
              className="btn-primary contact-submit"
              disabled={status === "sending"}
            >
              <FaPaperPlane />
              {status === "sending" ? "Sending…" : "Send message"}
            </button>

            {status === "success" && (
              <p className="form-status form-status-success" role="status">
                Message sent — thanks for reaching out, I’ll reply within 24 hours.
              </p>
            )}
            {status === "error" && (
              <p className="form-status form-status-error" role="alert">
                Something went wrong sending your message. Please try again or
                email me directly at{" "}
                <a href="mailto:pauloeloundou@icloud.com">pauloeloundou@icloud.com</a>.
              </p>
            )}
          </form>
        </div>
      </section>

      <section className="availability">
        <h2>Available for</h2>
        <div className="achievement-grid">
          <div className="achievement-card">
            <FaBriefcase />
            <h3>Internships</h3>
          </div>
          <div className="achievement-card">
            <FaLaptopCode />
            <h3>Freelancing</h3>
          </div>
          <div className="achievement-card">
            <FaUsers />
            <h3>Team projects</h3>
          </div>
          <div className="achievement-card">
            <FaGlobe />
            <h3>Remote work</h3>
          </div>
        </div>
      </section>

      <Footer />
    </PageTransition>
  );
}

export default Contact;