import type { Element, ElementContent, Root } from "hast";
import { fromHtml } from "hast-util-from-html";
import { visit } from "unist-util-visit";
import { resolveImage } from "./assets";
import { readDiagram, stackedSource, wantsStack } from "./diagrams";
import type { Post } from "./posts";

export interface Heading {
  id: string;
  text: string;
  depth: 2 | 3;
}

const textOf = (node: ElementContent | Root): string => {
  if (node.type === "text") return node.value;
  return "children" in node ? node.children.map((c) => textOf(c as ElementContent)).join("") : "";
};

const classes = (node: Element): string[] => {
  const value = node.properties?.className;
  return Array.isArray(value) ? value.map(String) : [];
};

const el = (
  tagName: string,
  properties: Element["properties"],
  children: ElementContent[],
): Element => ({ type: "element", tagName, properties, children });

/** A diagram wider than the text column keeps a readable size and scrolls on a phone. */
const WIDE_DIAGRAM_PX = 720;

/**
 * ```mermaid title="What the diagram shows"
 * Swaps the code block for the SVG that `npm run blog:prepare` drew. The
 * title is the text alternative and the visible caption.
 */
export function rehypeMermaid(post: Post) {
  return () => (tree: Root) => {
    visit(tree, "element", (node, index, parent) => {
      if (node.tagName !== "pre" || !parent || index === undefined) return;
      const code = node.children.find(
        (c): c is Element => c.type === "element" && c.tagName === "code",
      );
      if (!code || !classes(code).includes("language-mermaid")) return;

      const meta = String((code.data as { meta?: string } | undefined)?.meta ?? "");
      const title = /title="([^"]+)"/.exec(meta)?.[1];
      const source = textOf(code);
      const svg = readDiagram(post.dir, source);
      // `stack`: a top-to-bottom drawing for narrow screens (see diagrams.ts).
      const stackedText = wantsStack(meta) ? stackedSource(source) : null;
      const stackedSvg = stackedText ? readDiagram(post.dir, stackedText) : null;

      if (svg === null || (stackedText !== null && stackedSvg === null)) {
        if (process.env.NODE_ENV !== "development") {
          throw new Error(
            `blog/${post.slug}: a mermaid diagram has no SVG file. Run \`npm run blog:prepare\` and commit content/blog/${post.slug}/.diagrams/.`,
          );
        }
        parent.children[index] = el("p", { className: ["post-diagram-missing"] }, [
          { type: "text", value: "Diagram not drawn yet. Run `npm run blog:prepare`, then reload." },
        ]);
        return;
      }

      const naturalWidth = Number(/max-width:\s*([\d.]+)px/.exec(svg)?.[1] ?? 0);
      const figure = el(
        "figure",
        {
          className: [
            "post-diagram",
            ...(naturalWidth > WIDE_DIAGRAM_PX ? ["is-wide"] : []),
            ...(stackedSvg ? ["has-stacked"] : []),
          ],
        },
        [
          el(
            "div",
            {
              className: ["post-diagram-scroll"],
              role: "img",
              ariaLabel: title ?? "Diagram",
              tabIndex: 0,
            },
            stackedSvg
              ? [
                  el("div", { className: ["post-diagram-across"] }, fromHtml(svg, { fragment: true }).children as ElementContent[]),
                  el("div", { className: ["post-diagram-stacked"] }, fromHtml(stackedSvg, { fragment: true }).children as ElementContent[]),
                ]
              : (fromHtml(svg, { fragment: true }).children as ElementContent[]),
          ),
          ...(title ? [el("figcaption", {}, [{ type: "text", value: title }])] : []),
        ],
      );
      parent.children[index] = figure;
    });
  };
}

/**
 * Markdown images: `![What it shows](./file.png)`. The file must be in the
 * post folder and the alt text is required; either problem fails the build.
 */
export function rehypePostImages(post: Post) {
  return () => (tree: Root) => {
    visit(tree, "element", (node) => {
      if (node.tagName !== "img") return;
      const src = String(node.properties?.src ?? "");
      const alt = String(node.properties?.alt ?? "").trim();
      if (!alt) {
        throw new Error(`blog/${post.slug}: image "${src}" has no alt text. Write ![what it shows](${src}).`);
      }
      const image = resolveImage(post.slug, src);
      node.properties = { ...node.properties, src: image.url, width: image.width, height: image.height };
    });
  };
}

/** Collects the `##` and `###` headings for the table of contents. Run after rehype-slug. */
export function rehypeCollectHeadings(into: Heading[]) {
  return () => (tree: Root) => {
    visit(tree, "element", (node) => {
      if (node.tagName !== "h2" && node.tagName !== "h3") return;
      const id = String(node.properties?.id ?? "");
      // "footnote-label" is the hidden heading remark-gfm puts over the footnotes.
      if (!id || id === "footnote-label") return;
      into.push({ id, text: textOf(node).trim(), depth: node.tagName === "h2" ? 2 : 3 });
    });
  };
}
