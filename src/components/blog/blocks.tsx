import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaDownload } from "react-icons/fa";
import { BLOG_AUTHOR_LINE, SCORECARD_CTA } from "@/data/blog";
import { SCORECARD_PATH } from "@/data/scorecard";
import { CALENDLY_URL } from "@/data/site";
import { resolveAsset, resolveImage } from "@/lib/blog/assets";
import CopyButton from "./CopyButton";
import LogoMark from "./LogoMark";

/* The blocks a post can use. content/blog/README.md shows one example of each. */

const CALLOUT_LABELS = { note: "Note", tip: "Tip", warning: "Warning", example: "Example" } as const;
type CalloutType = keyof typeof CALLOUT_LABELS;

/** <Callout type="note|tip|warning|example" title="…">. "example" is for made-up numbers. */
export const Callout = ({
  type = "note",
  title,
  children,
}: {
  type?: CalloutType;
  title?: string;
  children: ReactNode;
}) => {
  if (!(type in CALLOUT_LABELS)) throw new Error(`<Callout>: unknown type "${type}"`);
  return (
    <aside className={`post-callout post-callout-${type}`}>
      <p className="post-callout-label">{CALLOUT_LABELS[type]}</p>
      {title && <p className="post-callout-title">{title}</p>}
      <div className="post-callout-body">{children}</div>
    </aside>
  );
};

/** <KeyTakeaways> around a short markdown list. */
export const KeyTakeaways = ({ title = "Key takeaways", children }: { title?: string; children: ReactNode }) => (
  <aside className="post-takeaways">
    <p className="post-takeaways-title">{title}</p>
    {children}
  </aside>
);

/**
 * <Checklist> around a markdown list. A numbered list (1. 2. 3.) gets number
 * badges; a bulleted list gets check boxes. Display only.
 */
export const Checklist = ({ title, children }: { title?: string; children: ReactNode }) => (
  <div className="post-checklist">
    {title && <p className="post-checklist-title">{title}</p>}
    {children}
  </div>
);

/** The author line: the logo mark, never a photo. */
export const AuthorLine = () => (
  <span className="post-author">
    <LogoMark />
    {BLOG_AUTHOR_LINE}
  </span>
);

/** The box at the end of every post. Also usable mid-post as <ScorecardCTA />. */
export const ScorecardCTA = () => (
  <aside className="post-cta su-band is-wide" aria-label="Free Startup AI Scorecard">
    <h2 className="post-cta-heading">{SCORECARD_CTA.heading}</h2>
    <p className="post-cta-text">{SCORECARD_CTA.text}</p>
    <Link href={SCORECARD_PATH} className="su-btn su-btn-amber su-btn-large">
      {SCORECARD_CTA.button}
      <FaArrowRight className="su-btn-icon" aria-hidden="true" />
    </Link>
    <a href={CALENDLY_URL} className="post-cta-link" target="_blank" rel="noopener noreferrer">
      {SCORECARD_CTA.callLink}
    </a>
  </aside>
);

/** A table scrolls inside its own box, so a wide one never widens the page. */
export const Table = (props: React.ComponentProps<"table">) => (
  <div className="post-table" tabIndex={0} role="region" aria-label="Table">
    <table {...props} />
  </div>
);

/** A highlighted code block with its copy button. */
export const CodeBlock = (props: React.ComponentProps<"pre">) => (
  <div className="post-code">
    <CopyButton fromCode label="Copy" className="post-code-copy" />
    <pre {...props} />
  </div>
);

const TEXT_SIZES = "(max-width: 760px) 100vw, 720px";
const WIDE_SIZES = "(max-width: 1000px) 100vw, 960px";

/** One image that opens at full size when tapped. */
const LinkedImage = ({
  url,
  alt,
  width,
  height,
  sizes,
  priority,
}: {
  url: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  priority?: boolean;
}) => (
  <a href={url} className="post-image-link" target="_blank" rel="noopener" aria-label={`Open full size: ${alt}`}>
    <Image src={url} alt={alt} width={width} height={height} sizes={sizes} priority={priority} />
  </a>
);

/** The blocks that need to know which post they are in (to find its files). */
export function postBlocks(slug: string) {
  /** A markdown image. src, width and height were set by rehypePostImages. */
  const Img = ({ src, alt, width, height }: React.ComponentProps<"img">) => (
    <LinkedImage
      url={String(src)}
      alt={alt ?? ""}
      width={Number(width)}
      height={Number(height)}
      sizes={TEXT_SIZES}
    />
  );

  /** <Figure src="./file.png" alt="…" caption="…" wide /> */
  const Figure = ({
    src,
    alt,
    caption,
    wide = false,
    priority = false,
  }: {
    src: string;
    alt: string;
    caption?: string;
    wide?: boolean;
    priority?: boolean;
  }) => {
    if (!alt?.trim()) throw new Error(`blog/${slug}: <Figure src="${src}"> has no alt text`);
    const image = resolveImage(slug, src);
    return (
      <figure className={wide ? "post-figure is-wide" : "post-figure"}>
        <LinkedImage
          url={image.url}
          alt={alt}
          width={image.width}
          height={image.height}
          sizes={wide ? WIDE_SIZES : TEXT_SIZES}
          priority={priority}
        />
        {caption && <figcaption>{caption}</figcaption>}
      </figure>
    );
  };

  /** <Download href="./file.pdf" label="…" /> */
  const Download = ({ href, label }: { href: string; label: string }) => {
    if (!label?.trim()) throw new Error(`blog/${slug}: <Download href="${href}"> has no label`);
    const file = resolveAsset(slug, href);
    return (
      <p className="post-download">
        <a href={file.url} className="su-btn" download>
          <FaDownload className="su-btn-icon" aria-hidden="true" />
          {label}
        </a>
      </p>
    );
  };

  return { Img, Figure, Download };
}
