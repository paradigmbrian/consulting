import { describe, expect, it } from "vitest";
import { demoRegistry } from "../demos/registry";
import { showcaseRegistry } from "../showcases/registry";
import { objections } from "./objections";
import {
  CAPACITY,
  FOUNDING_SLOTS,
  FOUNDING_SLOTS_OPEN,
  foundingOffer,
  foundingSlotStates,
  retainer,
  sprint,
  sprintCredit,
  usd,
} from "./offers";
import { getService, publishedServices, servicePath, services } from "./services";
import { smallBusiness } from "./smallBusiness";
import { SITE_SHORT_NAME } from "./site";
import { workflows } from "./workflows";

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
    const titles = [...services.map((s) => s.metaTitle), smallBusiness.metaTitle];
    const descriptions = [
      ...services.map((s) => s.metaDescription),
      smallBusiness.metaDescription,
    ];
    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);
    for (const d of descriptions) {
      expect(d.length).toBeGreaterThanOrEqual(70);
      expect(d.length).toBeLessThanOrEqual(160);
    }
  });

  it("keeps every meta title, with the site suffix, within 60 characters", () => {
    for (const title of [...services.map((s) => s.metaTitle), smallBusiness.metaTitle]) {
      expect(`${title} | ${SITE_SHORT_NAME}`.length, title).toBeLessThanOrEqual(60);
    }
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

  it("keeps founding prices below full prices", () => {
    expect(sprint.foundingPrice).toBeLessThan(sprint.price);
    expect(retainer.foundingMonthlyPrice).toBeLessThan(retainer.monthlyPrice);
  });

  it("states capacity and founding slots as real, small limits", () => {
    expect(CAPACITY).toEqual({ retainers: 3, sprints: 1 });
    expect(FOUNDING_SLOTS).toBe(3);
  });

  it("never claims more open founding spots than exist", () => {
    expect(Number.isInteger(FOUNDING_SLOTS_OPEN)).toBe(true);
    expect(FOUNDING_SLOTS_OPEN).toBeGreaterThanOrEqual(0);
    expect(FOUNDING_SLOTS_OPEN).toBeLessThanOrEqual(FOUNDING_SLOTS);
  });

  it("states the founding deal as one package only while a spot is open", () => {
    expect(foundingOffer === null).toBe(FOUNDING_SLOTS_OPEN === 0);
    if (!foundingOffer) return;
    expect(foundingOffer.label).toContain(String(FOUNDING_SLOTS_OPEN));
    expect(foundingOffer.terms).toContain(usd(sprint.foundingPrice));
    expect(foundingOffer.terms).toContain(usd(retainer.foundingMonthlyPrice));
    expect(foundingOffer.terms).toContain("testimonial");
  });

  it("credits the fee the client paid, inside the credit window", () => {
    expect(sprintCredit).toContain("fee you paid");
    expect(sprintCredit).toContain(`${sprint.creditWindowDays} days`);
  });

  it("formats dollars with a thousands separator", () => {
    expect(usd(3000)).toBe("$3,000");
    expect(usd(500)).toBe("$500");
  });

  it("lists the six Sprint deliverables", () => {
    expect(sprint.deliverables).toHaveLength(6);
  });
});

describe("objections", () => {
  it("answers the four objections, each with a unique question", () => {
    expect(objections).toHaveLength(4);
    expect(new Set(objections.map((o) => o.q)).size).toBe(4);
    for (const o of objections) expect(o.a.length).toBeGreaterThan(40);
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

describe("founding spots", () => {
  it("draws taken founding spots first and clamps the count", () => {
    expect(foundingSlotStates(3, 3)).toEqual(["open", "open", "open"]);
    expect(foundingSlotStates(1, 3)).toEqual(["taken", "taken", "open"]);
    expect(foundingSlotStates(0, 3)).toEqual(["taken", "taken", "taken"]);
    expect(foundingSlotStates(5, 3)).toEqual(["open", "open", "open"]);
    expect(foundingSlotStates(-1, 3)).toEqual(["taken", "taken", "taken"]);
  });

  it("matches the number of open spots the site prints", () => {
    expect(foundingSlotStates().filter((s) => s === "open")).toHaveLength(FOUNDING_SLOTS_OPEN);
    expect(foundingSlotStates()).toHaveLength(FOUNDING_SLOTS);
  });
});
