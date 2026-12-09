import { describe, expect, it } from "vitest";
import { allPosts, isPublished, parsePost, publishedPosts, readingMinutes, showDrafts, visiblePosts } from "./posts";

const DESCRIPTION = "A description that is long enough for the meta description rule of seventy characters.";
const post = (frontmatter: string, body = "Body text.\n") =>
  parsePost("a-post", "/nowhere", `---\n${frontmatter}\n---\n\n${body}`);
const valid = `title: "A post"\ndescription: "${DESCRIPTION}"\ndate: 2027-01-05`;

describe("parsePost", () => {
  it("reads a post and treats it as a draft until `draft: false`", () => {
    const p = post(valid);
    expect(p).toMatchObject({ slug: "a-post", title: "A post", date: "2027-01-05", draft: true, toc: false, tags: [] });
    expect(post(`${valid}\ndraft: false`).draft).toBe(false);
  });

  it.each([
    ["a missing title", `description: "${DESCRIPTION}"\ndate: 2027-01-05`, /title is required/],
    ["a short description", `title: "A"\ndescription: "Too short."\ndate: 2027-01-05`, /70 to 160/],
    ["a bad date", `title: "A"\ndescription: "${DESCRIPTION}"\ndate: "Jan 5"`, /YYYY-MM-DD/],
    ["an unknown key", `${valid}\ntitel: "typo"`, /unknown frontmatter key "titel"/],
    ["a hero with no alt text", `${valid}\nhero: ./x.png`, /heroAlt is required/],
    ["a hero file that is not there", `${valid}\nhero: ./x.png\nheroAlt: "x"`, /not in the post folder/],
    ["an emoji in the title", `title: "Ship it 🚀"\ndescription: "${DESCRIPTION}"\ndate: 2027-01-05`, /social card/],
    ["updated before date", `${valid}\nupdated: 2026-12-01`, /updated is before date/],
    ["a relative canonical", `${valid}\ncanonical: /elsewhere`, /https/],
  ])("rejects %s", (_name, frontmatter, message) => {
    expect(() => post(frontmatter)).toThrow(message);
  });

  it("rejects a `#` heading in the body but not a `#` inside a code block", () => {
    expect(() => post(valid, "# A second title\n")).toThrow(/start at `## `/);
    expect(() => post(valid, "```sh\n# a comment\n```\n")).not.toThrow();
  });
});

describe("publishing rules", () => {
  const live = post(`${valid}\ndraft: false`);

  it("publishes a post only when it is not a draft and its date has come", () => {
    expect(isPublished(live, "2027-01-05")).toBe(true);
    expect(isPublished(live, "2027-01-04")).toBe(false);
    expect(isPublished(post(valid), "2028-01-01")).toBe(false);
  });

  it("shows drafts in dev and Netlify previews, never in a production or plain build", () => {
    const env = (e: Record<string, string>) => e as unknown as NodeJS.ProcessEnv;
    expect(showDrafts(env({ NODE_ENV: "development" }))).toBe(true);
    expect(showDrafts(env({ NODE_ENV: "production", CONTEXT: "deploy-preview" }))).toBe(true);
    expect(showDrafts(env({ NODE_ENV: "production", CONTEXT: "branch-deploy" }))).toBe(true);
    expect(showDrafts(env({ NODE_ENV: "production", BLOG_DRAFTS: "1" }))).toBe(true);
    expect(showDrafts(env({ NODE_ENV: "production", CONTEXT: "production" }))).toBe(false);
    expect(showDrafts(env({ NODE_ENV: "production" }))).toBe(false);
  });
});

describe("the posts in content/blog", () => {
  it("all pass validation, and the style guide stays a draft", () => {
    const guide = allPosts().find((p) => p.slug === "style-guide");
    expect(guide?.draft).toBe(true);
    expect(guide?.toc).toBe(true);
  });

  it("keeps every draft out of the published list, and out of this (production-like) run", () => {
    expect(publishedPosts().some((p) => p.draft)).toBe(false);
    expect(visiblePosts()).toEqual(publishedPosts());
  });
});

describe("readingMinutes", () => {
  it("counts about 225 words a minute and never returns zero", () => {
    expect(readingMinutes("")).toBe(1);
    expect(readingMinutes("word ".repeat(450))).toBe(2);
    expect(readingMinutes("word ".repeat(451))).toBe(3);
  });
});
