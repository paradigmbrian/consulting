import { describe, expect, it } from "vitest";
import { buildLlmsTxt } from "./llms";

describe("buildLlmsTxt", () => {
  const text = buildLlmsTxt();

  it("opens with the site name and a blockquote summary", () => {
    const lines = text.split("\n");
    expect(lines[0]).toBe("# Paradigm Shift Software Development");
    expect(lines[2].startsWith("> ")).toBe(true);
  });

  it("ends with exactly one trailing newline", () => {
    expect(text).toMatch(/[^\n]\n$/);
  });

  it("lists two services, six prices, the automations, nine demos and a contact link", () => {
    // trimEnd: the file's own trailing newline is not part of the last section.
    const section = (heading: string): string[] =>
      text.trimEnd().split(`## ${heading}\n\n`)[1].split("\n\n")[0].split("\n");
    expect(section("Services")).toHaveLength(2);
    expect(section("Pricing")).toHaveLength(6);
    // The index page, then the nine workflows.
    expect(section("Small business automations")).toHaveLength(10);
    expect(section("Interactive demos")).toHaveLength(9);
    expect(section("Contact")).toHaveLength(1);
  });

  it("uses absolute URLs in markdown links", () => {
    expect(text).toContain(
      "- [14-Day AI Strategy Sprint](https://paradigmshiftdev.io/services/ai-strategy-sprint): ",
    );
    expect(text).toContain("- [Lead capture for contractors](https://paradigmshiftdev.io/small-business): ");
    expect(text).not.toMatch(/\]\(\//);
  });

  it("states the approved prices and the one call to action", () => {
    expect(text).toContain("AI Cost and Observability Check: $2,000 fixed fee, one week.");
    expect(text).toContain("14-Day AI Strategy Sprint: $4,500 fixed fee.");
    expect(text).toContain("Fractional AI Lead, Lead: $3,000 per month.");
    expect(text).toContain("Fractional AI Lead, Lead Plus: $5,000 per month.");
    expect(text).toContain("AI Build Project: from $10,000. For Sprint and retainer clients.");
    expect(text).toContain("90-minute AI Strategy Session: $750");
    expect(text).not.toMatch(/founding|testimonial/i);
    expect(text).toContain("- [Book a 20-minute AI strategy call](https://calendly.com/");
  });
});
