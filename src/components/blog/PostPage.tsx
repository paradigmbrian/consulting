import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { BLOG_PATH, BLOG_TITLE, blogPostPath } from "@/data/blog";
import { formatDay, visiblePosts, type Post } from "@/lib/blog/posts";
import { renderPost } from "@/lib/blog/render";
import { absoluteUrl, articleJsonLd } from "@/lib/seo";
import { statusLabel } from "./BlogIndex";
import CopyButton from "./CopyButton";
import { TocBox, TocSidebar } from "./Toc";
import { AuthorLine, ScorecardCTA, postBlocks } from "./blocks";
import "../startup/startup.css";
import "./blog.css";

const PostPage = async ({ post }: { post: Post }) => {
  const { content, headings } = await renderPost(post);
  const { Figure } = postBlocks(post.slug);
  const showToc = post.toc && headings.length > 0;
  const status = statusLabel(post);

  const url = absoluteUrl(blogPostPath(post.slug));
  const share = encodeURIComponent(url);

  // Newest first, so the post before this one in the list is the newer one.
  const posts = visiblePosts();
  const at = posts.findIndex((p) => p.slug === post.slug);
  const newer = at > 0 ? posts[at - 1] : undefined;
  const older = at < posts.length - 1 ? posts[at + 1] : undefined;

  return (
    <article className="post">
      {status && (
        <p className="post-banner" role="note">
          <strong>{status.toUpperCase()}</strong>{" "}
          {post.draft
            ? "This post is not published. It shows only in local dev and deploy previews."
            : `This post goes live on ${formatDay(post.date)}, after the next deploy on or after that day.`}
        </p>
      )}
      <header className="su-band post-head">
        <div className="container">
          <div className="post-head-inner">
            <p className="su-eyebrow">
              <Link href={BLOG_PATH} className="post-head-back">
                {BLOG_TITLE}
              </Link>
            </p>
            <h1 className="post-title">{post.title}</h1>
            <p className="post-description">{post.description}</p>
            <p className="post-meta">
              <AuthorLine />
              <span aria-hidden="true">·</span>
              <time dateTime={post.date}>{formatDay(post.date)}</time>
              {post.updated && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    Updated <time dateTime={post.updated}>{formatDay(post.updated)}</time>
                  </span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{post.readingMinutes} min read</span>
            </p>
          </div>
        </div>
      </header>

      <div className="container">
        <div className={showToc ? "post-layout has-toc" : "post-layout"}>
          <div className="post-main">
            <div className="post-body">
              {post.hero && <Figure src={post.hero} alt={post.heroAlt ?? ""} wide priority />}
              {showToc && <TocBox headings={headings} />}
              {content}
            </div>

            <footer className="post-foot">
              <ScorecardCTA />
              <p className="post-share">
                <span>Share:</span>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${share}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
                <a
                  href={`https://x.com/intent/post?url=${share}&text=${encodeURIComponent(post.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  X
                </a>
                <CopyButton text={url} label="Copy link" className="post-share-copy" />
              </p>
              {(newer || older) && (
                <nav className="post-nav" aria-label="More posts">
                  {older ? (
                    <Link href={blogPostPath(older.slug)} className="post-nav-link">
                      <span className="post-nav-label">Previous post</span>
                      <span className="post-nav-title">{older.title}</span>
                    </Link>
                  ) : (
                    <span />
                  )}
                  {newer && (
                    <Link href={blogPostPath(newer.slug)} className="post-nav-link post-nav-next">
                      <span className="post-nav-label">Next post</span>
                      <span className="post-nav-title">{newer.title}</span>
                    </Link>
                  )}
                </nav>
              )}
            </footer>
          </div>
          {showToc && <TocSidebar headings={headings} />}
        </div>
      </div>
      <JsonLd data={articleJsonLd(post)} />
    </article>
  );
};

export default PostPage;
