import { describe, expect, it } from "vitest";
import { about, finalCta, hero, heroCard, pains, smbFaq, wontDo } from "./smbHome";
import { FORBIDDEN_IN_SMB_COPY } from "./voiceRules";

/**
 * The handoff's search list for the home and offer pages. Whole words, so
 * "contractors" does not count as "CTO".
 */
const STARTUP_WORDS = /\bfounders?\b|\bCTOs?\b|\bboard\b|startup|\bSeries\b|\bstaff\b/i;

describe("small business home copy", () => {
  it("has the handoff's hero", () => {
    expect(hero.eyebrow).toBe("For Texas HVAC, plumbing and electrical contractors");
    expect(hero.title).toBe("Catch the calls and leads you miss while you're on a job");
    expect(hero.secondaryLabel).toBe("See the $500 Lead Leak Check");
    // Brian, 14 Dec 2026: no big price on the card; the button states it.
    expect(heroCard).toEqual({
      headline: "Your own numbers in two weeks",
      body: "Missed calls, slow replies, leads nobody answered. Credited if you go ahead. 30-day money-back.",
    });
  });

  it("has four pains and four things we won't do", () => {
    expect(pains).toHaveLength(4);
    expect(wontDo).toEqual([
      "No AI calling your customers out of the blue.",
      "On calls and texts, the AI never quotes a price or books a job. You or your office do.",
      "No taking card numbers by phone.",
      "No accounts in our name that you can't get back.",
    ]);
  });

  it("asks the kept question first, then the six new ones", () => {
    expect(smbFaq.map((f) => f.q)).toEqual([
      "Is this just ChatGPT with extra steps?",
      "Will my customers know it's AI?",
      "What if it gets something wrong?",
      "Do I have to switch software?",
      "What does it cost each month?",
      "You're not local. How does this work?",
      "Is my data safe?",
    ]);
  });

  it("ends on the handoff's call to action", () => {
    expect(finalCta.title).toBe("Find out how many leads you're missing.");
  });

  it("stays in the house voice", () => {
    const all = JSON.stringify({ hero, heroCard, pains, wontDo, smbFaq, finalCta, about });
    expect(all).not.toMatch(FORBIDDEN_IN_SMB_COPY);
  });

  it("uses no startup word outside the About paragraph", () => {
    expect(JSON.stringify({ hero, heroCard, pains, wontDo, smbFaq, finalCta })).not.toMatch(
      STARTUP_WORDS,
    );
    // The one exception is Brian's own About text (14 Dec 2026): "building
    // software at startups". It is his wording, so it stays.
    expect(about.paragraph).toContain("10 years building software at startups");
    expect(about.paragraph.replace("at startups", "")).not.toMatch(STARTUP_WORDS);
    expect(about.proof).not.toMatch(STARTUP_WORDS);
    expect(about.proof).toBe(
      "I track every call an AI makes. On one build, that found a change that cut cost per question by 76%.",
    );
    expect(about).not.toHaveProperty("proofLinkLabel");
  });
});
