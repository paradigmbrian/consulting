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

  it("lists both campaigns: services, prices, the use cases, nine demos and two contact links", () => {
    // trimEnd: the file's own trailing newline is not part of the last section.
    const section = (heading: string): string[] =>
      text.trimEnd().split(`## ${heading}\n\n`)[1].split("\n\n")[0].split("\n");
    expect(section("Startup services")).toHaveLength(2);
    expect(section("Startup pricing")).toHaveLength(6);
    // The home page, then the three offers.
    expect(section("Small business services")).toHaveLength(4);
    // Three offers and the Team AI Session.
    expect(section("Small business pricing")).toHaveLength(4);
    expect(section("Small business use cases")).toHaveLength(9);
    expect(section("Interactive demos")).toHaveLength(9);
    expect(section("Contact")).toHaveLength(2);
  });

  it("puts the active campaign first", () => {
    const smb = buildLlmsTxt("smb");
    const startup = buildLlmsTxt("startup");
    expect(smb.indexOf("## Small business services")).toBeLessThan(smb.indexOf("## Startup services"));
    expect(startup.indexOf("## Startup services")).toBeLessThan(
      startup.indexOf("## Small business services"),
    );
    expect(smb.split("\n")[2]).toContain("For Texas contractors");
    expect(startup.split("\n")[2]).toContain("pre-seed to Series B startups");
    expect(smb.indexOf("free-20-minute-lead-call")).toBeLessThan(smb.indexOf("ai-strategy-call-20-min"));
    // The same content either way, in a different order.
    expect(smb.length).toBe(startup.length - startup.split("\n")[2].length + smb.split("\n")[2].length);
  });

  it("states the small business prices and terms", () => {
    expect(text).toContain("- Lead Leak Check: $500. Credited in full if you start a Setup within 60 days. 30-day money-back.");
    expect(text).toContain("- Lead Catch Setup: $1,500 fixed.");
    expect(text).toContain("- Watch Plan: $300 per month.");
    expect(text).toContain("- Team AI Session: $1,200");
    expect(text).toContain("- [Book a free 20-minute call](https://calendly.com/brian-paradigmshiftdev/free-20-minute-lead-call)");
    const smbPart = text.slice(text.indexOf("## Small business services"), text.indexOf("## Interactive demos"));
    expect(smbPart).not.toContain("—");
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
