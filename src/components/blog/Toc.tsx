import type { Heading } from "@/lib/blog/rehype";

const TocList = ({ headings }: { headings: Heading[] }) => (
  <ol className="post-toc-list">
    {headings.map((h) => (
      <li key={h.id} className={h.depth === 3 ? "post-toc-sub" : undefined}>
        <a href={`#${h.id}`}>{h.text}</a>
      </li>
    ))}
  </ol>
);

/** A collapsible "On this page" box. Shown at the top of the post below 1200px. */
export const TocBox = ({ headings }: { headings: Heading[] }) => (
  <details className="post-toc-box">
    <summary>On this page</summary>
    <nav aria-label="On this page">
      <TocList headings={headings} />
    </nav>
  </details>
);

/** The sticky sidebar. Shown from 1200px up; the box above is hidden there. */
export const TocSidebar = ({ headings }: { headings: Heading[] }) => (
  <nav className="post-toc-side" aria-label="On this page">
    <p className="post-toc-title">On this page</p>
    <TocList headings={headings} />
  </nav>
);
