import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageTransition from "../components/PageTransition";
import PostBody from "../components/PostBody";
import PostCard from "../components/PostCard";
import NotFound from "./NotFound";
import posts from "../data/posts";
import { formatDate, readingMinutes } from "../utils/blog";
import { useDocumentTitle } from "../utils/useDocumentTitle";

function BlogPost() {
  const { slug } = useParams();
  const index = posts.findIndex((post) => post.slug === slug);
  const post = index === -1 ? undefined : posts[index];

  useDocumentTitle(post?.title ?? "Not found");

  if (!post) {
    return <NotFound subject="post" />;
  }

  // posts are newest first: the next index is the older post
  const newer = index > 0 ? posts[index - 1] : undefined;
  const older = index < posts.length - 1 ? posts[index + 1] : undefined;

  const related = posts
    .filter((other) => other.slug !== post.slug)
    .sort(
      (a, b) =>
        Number(b.category === post.category) - Number(a.category === post.category),
    )
    .slice(0, 2);

  return (
    <PageTransition>
      <Navbar />

      <section className="page article">
        <Link to="/blog" className="article-back">
          Back to the blog
        </Link>

        <header className="article-head">
          <p className="post-meta">
            <Link to={`/blog?category=${encodeURIComponent(post.category)}`} className="post-category">
              {post.category}
            </Link>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>{readingMinutes(post)} min read</span>
          </p>
          <h1>{post.title}</h1>
          <p className="article-lede">{post.excerpt}</p>
        </header>

        <PostBody blocks={post.blocks} />

        <div className="article-cta">
          <h2>Working on something similar?</h2>
          <p>
            I am open to internships, freelance projects and team roles. Tell me
            what you are building.
          </p>
          <Link to="/contact" className="btn-primary">
            Get in touch
          </Link>
        </div>

        <nav className="post-nav" aria-label="More posts">
          {newer ? (
            <Link to={`/blog/${newer.slug}`} rel="prev">
              <span>Newer post</span>
              {newer.title}
            </Link>
          ) : (
            <span />
          )}
          {older ? (
            <Link to={`/blog/${older.slug}`} rel="next" className="post-nav-next">
              <span>Older post</span>
              {older.title}
            </Link>
          ) : (
            <span />
          )}
        </nav>

        <section>
          <h2>Keep reading</h2>
          <div className="blog-grid">
            {related.map((other) => (
              <PostCard key={other.slug} post={other} />
            ))}
          </div>
        </section>
      </section>

      <Footer />
    </PageTransition>
  );
}

export default BlogPost;
