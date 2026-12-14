import Image from "next/image";
import Link from "next/link";
import { BLOG_TITLE, blogPostPath } from "@/data/blog";
import { blogFor } from "@/data/campaign";
import { resolveImage } from "@/lib/blog/assets";
import { formatDay, isPublished, visiblePosts, type Post } from "@/lib/blog/posts";
import "../startup/startup.css";
import "./blog.css";

/** "DRAFT" or "SCHEDULED": only ever drawn in dev and deploy previews. */
export const statusLabel = (post: Post): string | null =>
  post.draft ? "Draft" : isPublished(post) ? null : "Scheduled";

const PostCard = ({ post }: { post: Post }) => {
  const hero = post.hero ? resolveImage(post.slug, post.hero) : null;
  const status = statusLabel(post);
  return (
    <li className="blog-card">
      {hero && (
        <Link href={blogPostPath(post.slug)} className="blog-card-image" tabIndex={-1} aria-hidden="true">
          <Image
            src={hero.url}
            alt=""
            width={hero.width}
            height={hero.height}
            sizes="(max-width: 768px) 100vw, 320px"
          />
        </Link>
      )}
      <div className="blog-card-text">
        <p className="blog-card-meta">
          {status && <span className="post-status">{status}</span>}
          <time dateTime={post.date}>{formatDay(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{post.readingMinutes} min read</span>
        </p>
        <h2 className="blog-card-title">
          <Link href={blogPostPath(post.slug)}>{post.title}</Link>
        </h2>
        <p className="blog-card-description">{post.description}</p>
      </div>
    </li>
  );
};

const BlogIndex = () => {
  const posts = visiblePosts();
  const framing = blogFor();
  return (
    <>
      <section className="su-band blog-head">
        <div className="container">
          <div className="blog-head-inner">
            <h1 className="blog-head-title">{BLOG_TITLE}</h1>
            <p className="blog-head-intro">{framing.intro}</p>
          </div>
        </div>
      </section>
      <section className="blog-list-section">
        <div className="container">
          {posts.length > 0 ? (
            <ul className="blog-list">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </ul>
          ) : (
            <div className="blog-empty">
              <p className="blog-empty-title">First post coming soon</p>
              <p>
                {framing.emptyLead}{" "}
                <Link href={framing.emptyHref} className="su-text-link">
                  {framing.emptyLinkLabel}
                </Link>
                .
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default BlogIndex;
