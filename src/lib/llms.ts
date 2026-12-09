import { BLOG_INTRO, BLOG_PATH, BLOG_TITLE, blogPostPath } from "../data/blog";
import { buildProject, check, retainer, session, sprint, usd } from "../data/offers";
import { publishedServices, servicePath } from "../data/services";
import { SCORECARD_DESCRIPTION, SCORECARD_PATH, SCORECARD_TITLE } from "../data/scorecard";
import { CALENDLY_URL, CTA_LABEL, HOME_DESCRIPTION, SITE_NAME } from "../data/site";
import { smallBusiness } from "../data/smallBusiness";
import { workflowDemoPath, workflowPath } from "../data/workflowPaths";
import { publishedPosts } from "./blog/posts";
import { demoWorkflows, publishedWorkflows } from "./routes";
import { absoluteUrl } from "./seo";

const link = (name: string, path: string, note: string): string =>
  `- [${name}](${absoluteUrl(path)}): ${note}`;

/** https://llmstxt.org — a plain-markdown map of the site for language models. */
export function buildLlmsTxt(): string {
  const posts = publishedPosts();
  const sections: string[] = [
    `# ${SITE_NAME}`,
    `> ${HOME_DESCRIPTION}`,
    [
      "## Services",
      "",
      ...publishedServices.map((s) => link(s.name, servicePath(s.slug), `${s.eyebrow}. ${s.line}`)),
    ].join("\n"),
    [
      "## Pricing",
      "",
      `- ${check.name}: ${usd(check.price)} fixed fee, one week. ${check.creditNote}`,
      `- ${sprint.name}: ${usd(sprint.price)} fixed fee. ${sprint.guarantee}`,
      ...retainer.tiers.map(
        (t) => `- ${retainer.name}, ${t.name}: ${usd(t.monthlyPrice)} per month.`,
      ),
      `- ${buildProject.name}: from ${usd(buildProject.fromPrice)}. ${buildProject.audience}`,
      `- ${session.name}: ${usd(session.price)}, with a written summary.`,
    ].join("\n"),
    [
      "## Small business automations",
      "",
      link(smallBusiness.name, smallBusiness.path, `${smallBusiness.eyebrow}. ${smallBusiness.line}`),
      ...publishedWorkflows().map((w) => link(w.label, workflowPath(w.slug), w.cardSummary)),
    ].join("\n"),
    [
      "## Interactive demos",
      "",
      ...demoWorkflows().map((w) =>
        link(
          `${w.label} demo`,
          workflowDemoPath(w.slug),
          "A working click-through on a made-up business.",
        ),
      ),
    ].join("\n"),
    [
      "## Free scorecard",
      "",
      link(SCORECARD_TITLE, SCORECARD_PATH, SCORECARD_DESCRIPTION),
    ].join("\n"),
    // The blog is listed only once it has a published post.
    ...(posts.length > 0
      ? [
          [
            "## Blog",
            "",
            link(BLOG_TITLE, BLOG_PATH, BLOG_INTRO),
            ...posts.map((p) => link(p.title, blogPostPath(p.slug), p.description)),
          ].join("\n"),
        ]
      : []),
    ["## Contact", "", `- [${CTA_LABEL}](${CALENDLY_URL})`].join("\n"),
  ];
  return `${sections.join("\n\n")}\n`;
}
