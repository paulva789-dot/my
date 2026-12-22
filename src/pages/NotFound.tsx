import { useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageTransition from "../components/PageTransition";
import { useDocumentTitle } from "../utils/useDocumentTitle";

type Props = {
  /** What could not be found, for example "post". Defaults to "page". */
  subject?: string;
};

function NotFound({ subject = "page" }: Props) {
  useDocumentTitle("Not found");

  // Unknown URLs still return 200 (the app shell), so tell search engines
  // not to index this page instead of letting it count as a soft 404.
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  const title = `${subject.charAt(0).toUpperCase()}${subject.slice(1)} not found`;

  return (
    <PageTransition>
      <Navbar />

      <section className="page not-found">
        <h1>{title}</h1>
        <p className="section-text">
          The {subject} you are looking for does not exist or has moved. Head back
          to the home page, or browse the latest writing.
        </p>
        <div className="home-actions">
          <Link to="/" className="btn-primary">
            Back home
          </Link>
          <Link to="/blog" className="btn-secondary">
            Read the blog
          </Link>
        </div>
      </section>

      <Footer />
    </PageTransition>
  );
}

export default NotFound;
