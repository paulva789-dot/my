import { Link } from "react-router-dom";
import type { Post } from "../data/posts";
import { formatDate, readingMinutes } from "../utils/blog";

type Props = {
  post: Post;
  featured?: boolean;
};

function PostCard({ post, featured = false }: Props) {
  return (
    <article className={featured ? "post-card post-card-featured" : "post-card"}>
      <p className="post-meta">
        <span className="post-category">{post.category}</span>
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span>{readingMinutes(post)} min read</span>
      </p>

      <h3>
        <Link to={`/blog/${post.slug}`} className="post-link">
          {post.title}
        </Link>
      </h3>

      <p className="post-excerpt">{post.excerpt}</p>

      <span className="post-more" aria-hidden="true">
        Read post
      </span>
    </article>
  );
}

export default PostCard;
