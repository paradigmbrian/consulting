import type { ReactElement } from "react";
import rehypeShiki from "@shikijs/rehype";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeExternalLinks from "rehype-external-links";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import Chart from "@/components/blog/Chart";
import YouTube, { type YouTubeProps } from "@/components/blog/YouTube";
import {
  Callout,
  Checklist,
  CodeBlock,
  KeyTakeaways,
  ScorecardCTA,
  Table,
  postBlocks,
} from "@/components/blog/blocks";
import { resolveAsset } from "./assets";
import type { Post } from "./posts";
import { rehypeCollectHeadings, rehypeMermaid, rehypePostImages, type Heading } from "./rehype";

export interface RenderedPost {
  content: ReactElement;
  /** The `##` and `###` headings, for the table of contents. */
  headings: Heading[];
}

/** Compile one post's MDX to React on the server. Nothing here runs in the browser. */
export async function renderPost(post: Post): Promise<RenderedPost> {
  const headings: Heading[] = [];
  const { Img, Figure, Download } = postBlocks(post.slug);

  /** <YouTube id="…" title="…" poster="./cover.jpg" />: the cover image is optional. */
  const Video = ({ poster, ...props }: Omit<YouTubeProps, "posterUrl"> & { poster?: string }) => (
    <YouTube {...props} posterUrl={poster ? resolveAsset(post.slug, poster).url : undefined} />
  );

  const { content } = await compileMDX({
    source: post.body,
    components: {
      img: Img,
      pre: CodeBlock,
      table: Table,
      Figure,
      Download,
      Callout,
      KeyTakeaways,
      Checklist,
      ScorecardCTA,
      Chart,
      YouTube: Video,
    },
    options: {
      // <Chart data={[…]} /> needs a JavaScript value. Posts are our own files,
      // never visitor input; the "dangerous JS" block stays on.
      blockJS: false,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeMermaid(post),
          rehypePostImages(post),
          rehypeSlug,
          rehypeCollectHeadings(headings),
          [
            rehypeAutolinkHeadings,
            {
              behavior: "append",
              test: ["h2", "h3"],
              properties: { className: ["post-anchor"], ariaLabel: "Link to this section" },
              content: { type: "text", value: "#" },
            },
          ],
          [rehypeExternalLinks, { target: "_blank", rel: ["noopener", "noreferrer"] }],
          [
            rehypeShiki,
            { theme: "github-dark-default", defaultLanguage: "text", fallbackLanguage: "text" },
          ],
        ],
      },
    },
  });

  return { content, headings };
}
