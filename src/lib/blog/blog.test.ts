import { describe, expect, it } from "vitest";
import { articleJsonLd, postMetadata } from "../seo";
import { diagramHash, mermaidBlocks, readDiagram, stackedSource } from "./diagrams";
import { allPosts, parsePost, type Post } from "./posts";
import { buildRss } from "./rss";

const post = (extra = ""): Post =>
  parsePost(
    "a-post",
    "/nowhere",
    `---\ntitle: "Costs & <tags>"\ndescription: "A description that is long enough for the meta description rule of seventy characters."\ndate: 2027-01-05\ndraft: false\n${extra}---\n\nBody.\n`,
  );

describe("mermaid diagrams", () => {
  const body = "Text\n\n```mermaid title=\"One\"\nflowchart LR\n  A --> B\n```\n\n```ts\nconst a = 1;\n```\n\n```mermaid\nsequenceDiagram\n  A->>B: hi\n```\n";

  it("finds every mermaid block and nothing else", () => {
    expect(mermaidBlocks(body)).toEqual(["flowchart LR\n  A --> B", "sequenceDiagram\n  A->>B: hi"]);
  });

  it("adds a top-to-bottom drawing for a `stack` flowchart, and only for a left-to-right one", () => {
    const stacked = "```mermaid stack title=\"T\"\nflowchart LR\n  A --> B\n```\n";
    expect(mermaidBlocks(stacked)).toEqual(["flowchart LR\n  A --> B", "flowchart TB\n  A --> B"]);
    expect(stackedSource("sequenceDiagram\n  A->>B: hi")).toBeNull();
    expect(stackedSource("flowchart TB\n  A --> B")).toBeNull();
    // "stack" inside the title is not the option.
    expect(mermaidBlocks("```mermaid title=\"A stack of calls\"\nflowchart LR\n  A --> B\n```\n")).toHaveLength(1);
  });

  it("names a diagram by its text, ignoring space around it", () => {
    expect(diagramHash("flowchart LR\n  A --> B")).toBe(diagramHash("\nflowchart LR\n  A --> B\n\n"));
    expect(diagramHash("flowchart LR\n  A --> B")).not.toBe(diagramHash("flowchart LR\n  A --> C"));
  });

  it("has a committed SVG for every diagram in every post (the Netlify build cannot draw one)", () => {
    for (const p of allPosts()) {
      for (const source of mermaidBlocks(p.body)) {
        expect(readDiagram(p.dir, source), `${p.slug}: run npm run blog:prepare and commit .diagrams/`).not.toBeNull();
      }
    }
  });
});

describe("buildRss", () => {
  it("lists each post with an escaped title and its own URL", () => {
    const xml = buildRss([post()]);
    expect(xml).toContain("<title>Costs &amp; &lt;tags&gt;</title>");
    expect(xml).toContain("<link>https://paradigmshiftdev.io/blog/a-post</link>");
    expect(xml).toContain("<pubDate>Tue, 05 Jan 2027 00:00:00 GMT</pubDate>");
    expect(xml).toContain('href="https://paradigmshiftdev.io/blog/rss.xml"');
  });

  it("is a valid empty feed with no posts", () => {
    expect(buildRss([])).not.toContain("<item>");
  });
});

describe("post metadata", () => {
  it("uses the generated card, a self canonical and the feed link", () => {
    const meta = postMetadata(post());
    expect(meta.alternates?.canonical).toBe("/blog/a-post");
    expect(meta.alternates?.types).toHaveProperty("application/rss+xml");
    expect(meta.openGraph?.images).toEqual([expect.objectContaining({ url: "/og/blog-a-post.png" })]);
  });

  it("honours a canonical from the frontmatter", () => {
    expect(postMetadata(post('canonical: "https://example.com/original"\n')).alternates?.canonical).toBe(
      "https://example.com/original",
    );
  });

  it("marks a post that is not live as noindex", () => {
    const future = { ...post(), date: "2999-01-01" };
    expect(postMetadata(future).robots).toEqual({ index: false, follow: false });
    expect(postMetadata({ ...post(), date: "2020-01-01" }).robots).toBeUndefined();
  });

  it("names the author by first name only, with no job title, employer or profile link", () => {
    const ld = articleJsonLd(post());
    expect(ld.author).toEqual({ "@type": "Person", name: "Brian" });
    expect(ld.publisher).toMatchObject({ name: "Paradigm Shift Software Development LLC" });
    expect(JSON.stringify(ld)).not.toMatch(/jobTitle|worksFor|linkedin/i);
  });
});
