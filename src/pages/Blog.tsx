import { useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageTransition from "../components/PageTransition";
import PostCard from "../components/PostCard";
import posts, { postCategories } from "../data/posts";
import type { PostCategory } from "../data/posts";
import { useDocumentTitle } from "../utils/useDocumentTitle";

function Blog() {
  useDocumentTitle("Blog");

  const [params, setParams] = useSearchParams();
  const requested = params.get("category");
  const active = postCategories.find((category) => category === requested) ?? null;

  const select = (category: PostCategory | null) => {
    setParams(category ? { category } : {}, { replace: true });
  };

  const visible = active ? posts.filter((post) => post.category === active) : posts;
  const [featured, ...rest] = visible;
  const showFeatured = !active && featured !== undefined;
  const grid = showFeatured ? rest : visible;

  return (
    <PageTransition>
      <Navbar />

      <section className="page">
        <h1>Blog</h1>
        <p className="section-text">
          Notes on building web products: what I learned on my internship at
          Reeyo, how I design back ends and interfaces, and the fundamentals I
          keep coming back to.
        </p>

        <div className="blog-filters" role="group" aria-label="Filter posts by category">
          <button
            type="button"
            aria-pressed={active === null}
            onClick={() => select(null)}
          >
            All <span>{posts.length}</span>
          </button>
          {postCategories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={active === category}
              onClick={() => select(category)}
            >
              {category}{" "}
              <span>{posts.filter((post) => post.category === category).length}</span>
            </button>
          ))}
        </div>

        {showFeatured && (
          <div className="blog-featured" data-reveal>
            <PostCard post={featured} featured />
          </div>
        )}

        {grid.length > 0 && (
          <div className="blog-grid">
            {grid.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </section>

      <Footer />
    </PageTransition>
  );
}

export default Blog;
