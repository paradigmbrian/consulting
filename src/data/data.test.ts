import { describe, expect, it } from "vitest";
import { campaigns } from "./campaign";
import { demoRegistry } from "../demos/registry";
import { showcaseRegistry } from "../showcases/registry";
import { objections } from "./objections";
import {
  buildProject,
  CAPACITY,
  check,
  checkCredit,
  leadPlusAvailable,
  retainer,
  session,
  sprint,
  sprintCredit,
  tierCta,
  usd,
} from "./offers";
import { getService, publishedServices, servicePath, services } from "./services";
import { CALENDLY_URL, SITE_SHORT_NAME } from "./site";
import { featuredWorkflows, laterWorkflows, workflows } from "./workflows";

describe("services", () => {
  it("lists the startup path in order: the Sprint, then the retainer", () => {
    expect(publishedServices.map((s) => s.slug)).toEqual([
      "ai-strategy-sprint",
      "fractional-ai-lead",
    ]);
  });

  it("has unique slugs", () => {
    const slugs = services.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("has unique, non-empty meta titles and descriptions of sane length", () => {
    // The small business home's title and description are the campaign's.
    const titles = [...services.map((s) => s.metaTitle), campaigns.smb.homeTitle];
    const descriptions = [
      ...services.map((s) => s.metaDescription),
      campaigns.smb.homeDescription,
    ];
    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);
    for (const d of descriptions) {
      expect(d.length).toBeGreaterThanOrEqual(70);
      expect(d.length).toBeLessThanOrEqual(160);
    }
  });

  it("keeps every meta title, with the site suffix, within 60 characters", () => {
    for (const title of services.map((s) => s.metaTitle)) {
      expect(`${title} | ${SITE_SHORT_NAME}`.length, title).toBeLessThanOrEqual(60);
    }
    // An absolute title: it carries the site name itself.
    expect(campaigns.smb.homeTitle.length).toBeLessThanOrEqual(60);
  });

  it("resolves paths and lookups", () => {
    expect(servicePath("ai-strategy-sprint")).toBe("/services/ai-strategy-sprint");
    expect(getService("fractional-ai-lead")?.name).toBe("Fractional AI Lead");
    expect(getService("nope")).toBeUndefined();
  });
});

describe("offers", () => {
  it("prices the services from the offer ladder, not from a second copy", () => {
    expect(getService("ai-strategy-sprint")?.price).toBe(sprint.price);
    expect(getService("fractional-ai-lead")?.price).toBe(retainer.monthlyPrice);
  });

  it("states the prices Brian set on 5 Dec 2026", () => {
    expect(sprint.price).toBe(4500);
    expect(check.price).toBe(2000);
    expect(session.price).toBe(750);
    expect(retainer.tiers.map((t) => [t.name, t.monthlyPrice])).toEqual([
      ["Lead", 3000],
      ["Lead Plus", 5000],
    ]);
    expect(buildProject.fromPrice).toBe(10000);
  });

  it("gives each paid offer its own Stripe payment link", () => {
    expect(sprint.checkoutUrl).toBe("https://buy.stripe.com/9B6cN41VB4BI3db3Xrbsc05");
    expect(session.checkoutUrl).toBe("https://buy.stripe.com/fZu3cugQv6JQ4hf9hLbsc06");
    expect(check.checkoutUrl).toBe("https://buy.stripe.com/7sY4gyas70ls9Bz9hLbsc08");
    expect(retainer.tiers.map((t) => t.checkoutUrl)).toEqual([
      "https://buy.stripe.com/00wbJ02ZFfgm153dy1bsc02",
      "https://buy.stripe.com/cNi5kCas7c4a3db79Dbsc07",
    ]);
  });

  it("states the price on every buy button", () => {
    expect(sprint.ctaLabel).toBe("Pay & start the Sprint ($4,500)");
    expect(check.ctaLabel).toBe("Pay & start the Check ($2,000)");
    expect(session.ctaLabel).toBe("Pay & book a session ($750)");
    for (const offer of [sprint, check, session]) {
      expect(offer.ctaLabel).toContain(usd(offer.price));
    }
    for (const tier of retainer.tiers) {
      expect(tier.ctaLabel).toContain(`${usd(tier.monthlyPrice)}/month`);
    }
  });

  it("credits the Check toward the Sprint, with the Check's own price", () => {
    expect(checkCredit).toContain(usd(check.price));
    expect(checkCredit).toContain(`${check.creditWindowDays} days`);
    expect(check.creditNote).toContain(`${check.creditWindowDays} days`);
  });

  it("lists the seven tier rows, and only Lead Plus has hiring help and board prep", () => {
    expect(retainer.rows).toHaveLength(7);
    const plusOnly = retainer.rows.filter((r) => r.lead === false).map((r) => r.label);
    expect(plusOnly).toEqual(["Hiring help", "Board and investor AI prep"]);
    for (const row of retainer.rows) expect(row.plus).not.toBe(false);
  });

  it("turns the Lead Plus button into a waitlist while Lead Plus is booked", () => {
    const [lead, plus] = retainer.tiers;
    expect(typeof leadPlusAvailable).toBe("boolean");
    expect(tierCta(plus, true)).toEqual({
      label: "Pay & start Lead Plus ($5,000/month)",
      href: plus.checkoutUrl,
      kind: "pay",
      flag: null,
    });
    expect(tierCta(plus, false)).toEqual({
      label: "Join the waitlist",
      href: CALENDLY_URL,
      kind: "call",
      flag: "Currently booked",
    });
    // The switch never touches Lead.
    expect(tierCta(lead, false)).toEqual(tierCta(lead, true));
    expect(tierCta(lead, false).kind).toBe("pay");
  });

  it("states capacity as a real, small limit", () => {
    expect(CAPACITY).toEqual({ retainers: 3, sprints: 1 });
  });

  it("credits the fee the client paid, inside the credit window", () => {
    expect(sprintCredit).toBe(
      "Your Sprint fee takes $3,000 off your first retainer month if you start within 30 days.",
    );
    expect(sprintCredit).toContain(`${sprint.creditWindowDays} days`);
  });

  it("formats dollars with a thousands separator", () => {
    expect(usd(4500)).toBe("$4,500");
    expect(usd(750)).toBe("$750");
  });

  it("lists the six Sprint deliverables", () => {
    expect(sprint.deliverables).toHaveLength(6);
  });
});

describe("objections", () => {
  it("answers the four objections, each with a unique question", () => {
    expect(objections).toHaveLength(4);
    expect(new Set(objections.map((o) => o.q)).size).toBe(4);
    for (const o of objections) {
      expect(o.a.length).toBeGreaterThan(40);
      expect(o.a).not.toMatch(/founding|testimonial/i);
    }
  });
});

describe("workflows", () => {
  it("has unique slugs", () => {
    const slugs = workflows.map((w) => w.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("has a demo registered for exactly the published workflows that claim one", () => {
    const claimed = workflows
      .filter((w) => w.published && w.hasDemo)
      .map((w) => w.slug)
      .sort();
    expect(Object.keys(demoRegistry).sort()).toEqual(claimed);
  });

  it("has a showcase for every published workflow", () => {
    for (const w of workflows.filter((w) => w.published)) {
      expect(showcaseRegistry[w.slug], w.slug).toBeDefined();
    }
  });

  it("never ships a stat without a source URL", () => {
    for (const w of workflows) {
      if (!w.published) continue;
      for (const stat of w.stats) {
        expect(stat.sourceUrl, `${w.slug}: ${stat.label}`).toMatch(/^https?:\/\//);
      }
    }
  });
});

describe("the nine use cases (Brian, 14 Dec 2026)", () => {
  it("leads with missed calls and reviews, and ends with quoting and dispatch", () => {
    expect(workflows.map((w) => w.slug)).toEqual([
      "missed-call-text-back",
      "review-generation",
      "win-back-campaigns",
      "invoice-reminders",
      "new-customer-onboarding",
      "weekly-owner-reports",
      "tool-sync",
      "automated-quoting",
      "job-dispatch",
    ]);
  });

  it("says who approves a quote, and that every customer is asked for a review", () => {
    const line = (slug: string) => workflows.find((w) => w.slug === slug)?.cardSummary;
    expect(line("automated-quoting")).toBe("Drafts the quote, you approve it");
    expect(line("review-generation")).toBe("Asks every customer how the job went");
  });

  it("has no em dash, no \"10+\" and no emoji in any card or page", () => {
    // Icons are components: leave them out of the text.
    const text = JSON.stringify(workflows, (key, value) => (key === "icon" ? undefined : value));
    const hits = text.match(/[^.!?"]*(—|10\+|\p{Extended_Pictographic})[^.!?"]*/gu) ?? [];
    expect(hits).toEqual([]);
  });
});

describe("the demos shown on the small business home (Brian, 14 Dec 2026)", () => {
  // After the audit against the small business research: only the use cases
  // that match what is sold are linked. The other seven pages stay live.
  it("are missed-call text-back and review generation, in that order", () => {
    expect(featuredWorkflows().map((w) => w.slug)).toEqual([
      "missed-call-text-back",
      "review-generation",
    ]);
    expect(featuredWorkflows().every((w) => w.hasDemo)).toBe(true);
  });

  it("lists the other seven as add-ons, under owner-word names", () => {
    expect(laterWorkflows().map((w) => w.label)).toEqual([
      "Bring back past customers",
      "Get paid without chasing",
      "Welcome new customers",
      "Your numbers, every week",
      "Stop typing jobs in twice",
      "Quotes drafted for you to approve",
      "Help your office plan the day",
    ]);
  });

  it("gives every use case a plain name and a separate search title (Brian, 14 Dec 2026)", () => {
    expect(workflows.map((w) => [w.slug, w.label, w.seoTitle])).toEqual([
      ["missed-call-text-back", "Text back the calls you miss", "Missed Call Text Back for HVAC, Plumbing and Electrical"],
      ["review-generation", "Ask every customer for a review", "Google Review Requests for HVAC, Plumbing and Electrical"],
      ["win-back-campaigns", "Bring back past customers", "Customer Win-Back Texts for Contractors"],
      ["invoice-reminders", "Get paid without chasing", "Invoice and Payment Reminders for Contractors"],
      ["new-customer-onboarding", "Welcome new customers", "New Customer Onboarding for Contractors"],
      ["weekly-owner-reports", "Your numbers, every week", "Weekly Owner Reports for Contractors"],
      ["tool-sync", "Stop typing jobs in twice", "Job Software and Accounting Sync for Contractors"],
      ["automated-quoting", "Quotes drafted for you to approve", "Quote Drafting for Contractors"],
      ["job-dispatch", "Help your office plan the day", "Job Scheduling and Dispatch for Contractors"],
    ]);
  });
});
