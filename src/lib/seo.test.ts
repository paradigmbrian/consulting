import { describe, expect, it } from "vitest";
import { requireService } from "../data/services";
import { leakCheck, watchPlan } from "../data/smbOffers";
import { HOME_DESCRIPTION, SITE_SHORT_NAME } from "../data/site";
import { publishedWorkflows } from "./routes";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  demoBreadcrumb,
  demoMeta,
  faqJsonLd,
  homeRouteSeo,
  ogImagePath,
  ogName,
  organizationJsonLd,
  pageMetadata,
  personJsonLd,
  serviceJsonLd,
  smallBusinessJsonLd,
  smbOfferJsonLd,
  websiteJsonLd,
  workflowBreadcrumb,
  workflowJsonLd,
  workflowMeta,
} from "./seo";

const missedCall = publishedWorkflows().find(
  (w) => w.slug === "missed-call-text-back",
)!;

describe("urls", () => {
  it("builds absolute URLs with no trailing slash", () => {
    expect(absoluteUrl("/")).toBe("https://paradigmshiftdev.io");
    expect(absoluteUrl("/services/ai-strategy-sprint")).toBe(
      "https://paradigmshiftdev.io/services/ai-strategy-sprint",
    );
  });

  it("names OG images after the path", () => {
    expect(ogName("/")).toBe("home");
    expect(ogName("/small-business/tool-sync/demo")).toBe(
      "small-business-tool-sync-demo",
    );
    expect(ogImagePath("/")).toBe("/og/home.png");
  });
});

describe("pageMetadata", () => {
  const meta = pageMetadata({
    title: "14-Day AI Strategy Sprint",
    description: "Desc",
    path: "/services/ai-strategy-sprint",
  });

  it("sets title, description and a self-canonical", () => {
    expect(meta.title).toBe("14-Day AI Strategy Sprint");
    expect(meta.description).toBe("Desc");
    expect(meta.alternates?.canonical).toBe("/services/ai-strategy-sprint");
  });

  it("sets Open Graph and Twitter with the generated card", () => {
    expect(meta.openGraph).toMatchObject({
      url: "/services/ai-strategy-sprint",
      title: "14-Day AI Strategy Sprint | Paradigm Shift",
      description: "Desc",
      siteName: "Paradigm Shift Software Development",
    });
    expect(JSON.stringify(meta.openGraph)).toContain(
      "/og/services-ai-strategy-sprint.png",
    );
    expect(meta.twitter).toMatchObject({ card: "summary_large_image" });
  });

  it("supports an absolute title for the home page", () => {
    const home = pageMetadata({
      title: "Whole title",
      description: "D",
      path: "/",
      absoluteTitle: true,
    });
    expect(home.title).toEqual({ absolute: "Whole title" });
    expect(home.openGraph).toMatchObject({ title: "Whole title" });
  });
});

describe("workflow and demo meta", () => {
  const all = publishedWorkflows().flatMap((w) => [workflowMeta(w), demoMeta(w)]);

  it("gives every workflow and demo a unique title and description", () => {
    expect(new Set(all.map((m) => m.title)).size).toBe(all.length);
    expect(new Set(all.map((m) => m.description)).size).toBe(all.length);
  });

  it("keeps every description within 70–160 characters", () => {
    for (const m of all) {
      expect(m.description.length, m.title).toBeGreaterThanOrEqual(70);
      expect(m.description.length, m.title).toBeLessThanOrEqual(160);
    }
  });

  it("keeps every title, with the site suffix, within 60 characters", () => {
    for (const m of all) {
      expect(`${m.title} | ${SITE_SHORT_NAME}`.length, m.title).toBeLessThanOrEqual(60);
    }
  });

  it("titles a workflow by its label and a demo by label + Demo", () => {
    expect(workflowMeta(missedCall).title).toBe(missedCall.label);
    expect(demoMeta(missedCall).title).toBe(`${missedCall.label} Demo`);
  });

  it("uses the hand-written descriptions, not the hero copy", () => {
    expect(workflowMeta(missedCall).description).toBe(missedCall.metaDescription);
    expect(demoMeta(missedCall).description).toBe(missedCall.demoDescription);
    expect(workflowJsonLd(missedCall).description).toBe(missedCall.metaDescription);
  });
});

describe("site", () => {
  it("keeps the home description within 70–160 characters", () => {
    expect(HOME_DESCRIPTION.length).toBeGreaterThanOrEqual(70);
    expect(HOME_DESCRIPTION.length).toBeLessThanOrEqual(160);
  });
});

describe("JSON-LD", () => {
  it("describes the organization and website with stable ids", () => {
    expect(organizationJsonLd()).toMatchObject({
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": "https://paradigmshiftdev.io/#organization",
      name: "Paradigm Shift Software Development",
      url: "https://paradigmshiftdev.io",
      sameAs: ["https://www.linkedin.com/company/paradigm-shift-tech-consulting/"],
      founder: { "@id": "https://paradigmshiftdev.io/#founder" },
    });
    expect(websiteJsonLd()).toMatchObject({
      "@type": "WebSite",
      "@id": "https://paradigmshiftdev.io/#website",
      publisher: { "@id": "https://paradigmshiftdev.io/#organization" },
    });
  });

  it("names the founder without naming an employer", () => {
    expect(personJsonLd()).toEqual({
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": "https://paradigmshiftdev.io/#founder",
      name: "Brian Flannery",
      url: "https://paradigmshiftdev.io",
      worksFor: { "@id": "https://paradigmshiftdev.io/#organization" },
    });
  });

  it("describes a service, provided by the organization, with its price", () => {
    expect(serviceJsonLd(requireService("ai-strategy-sprint"))).toMatchObject({
      "@type": "Service",
      name: "14-Day AI Strategy Sprint",
      url: "https://paradigmshiftdev.io/services/ai-strategy-sprint",
      provider: { "@id": "https://paradigmshiftdev.io/#organization" },
      audience: { audienceType: "founders and CTOs" },
      offers: { "@type": "Offer", price: 4500, priceCurrency: "USD" },
    });
  });

  it("marks the retainer price as monthly", () => {
    expect(serviceJsonLd(requireService("fractional-ai-lead"))).toMatchObject({
      offers: { price: 3000, priceSpecification: { unitCode: "MON" } },
    });
  });

  it("describes the small business home as a service with no price of its own", () => {
    const data = smallBusinessJsonLd();
    expect(data).toMatchObject({
      "@type": "Service",
      name: "Lead capture for contractors",
      url: "https://paradigmshiftdev.io/small-business",
      audience: { audienceType: "Texas HVAC, plumbing and electrical contractors" },
    });
    expect(data.offers).toBeUndefined();
  });

  it("describes a workflow as a service and never emits stats", () => {
    const data = workflowJsonLd(missedCall);
    expect(data).toMatchObject({
      "@type": "Service",
      name: missedCall.label,
      url: "https://paradigmshiftdev.io/small-business/missed-call-text-back",
    });
    expect(JSON.stringify(data)).not.toContain("sourceUrl");
  });

  it("builds an FAQPage", () => {
    expect(faqJsonLd([{ q: "Q?", a: "A." }])).toEqual({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Q?",
          acceptedAnswer: { "@type": "Answer", text: "A." },
        },
      ],
    });
  });

  it("builds breadcrumbs with 1-based positions and absolute URLs", () => {
    const data = breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "X", path: "/x" },
    ]);
    expect(data.itemListElement).toEqual([
      { "@type": "ListItem", position: 1, name: "Home", item: "https://paradigmshiftdev.io" },
      { "@type": "ListItem", position: 2, name: "X", item: "https://paradigmshiftdev.io/x" },
    ]);
    const crumbs = workflowBreadcrumb(missedCall).itemListElement as { item: string }[];
    expect(crumbs).toHaveLength(3);
    expect(crumbs[1].item).toBe("https://paradigmshiftdev.io/small-business");
  });

  it("ends a demo breadcrumb at the demo itself", () => {
    const crumbs = demoBreadcrumb(missedCall).itemListElement as {
      position: number;
      name: string;
      item: string;
    }[];
    expect(crumbs).toHaveLength(4);
    expect(crumbs.map((c) => c.position)).toEqual([1, 2, 3, 4]);
    expect(crumbs[3]).toMatchObject({
      name: "Demo",
      item: "https://paradigmshiftdev.io/small-business/missed-call-text-back/demo",
    });
  });
});

describe("requireService", () => {
  it("throws on a slug the site does not define", () => {
    expect(() => requireService("nope")).toThrow("Unknown service: nope");
  });
});

describe("the three home routes", () => {
  it("while small business is active", () => {
    expect(homeRouteSeo("/", "smb")).toEqual({ canonical: "/", noindex: false, inSitemap: true });
    expect(homeRouteSeo("/small-business", "smb")).toEqual({
      canonical: "/",
      noindex: false,
      inSitemap: false,
    });
    expect(homeRouteSeo("/startups", "smb")).toEqual({
      canonical: "/startups",
      noindex: true,
      inSitemap: false,
    });
  });

  it("while startup is active", () => {
    expect(homeRouteSeo("/", "startup")).toEqual({ canonical: "/", noindex: false, inSitemap: true });
    expect(homeRouteSeo("/startups", "startup")).toEqual({
      canonical: "/",
      noindex: false,
      inSitemap: false,
    });
    expect(homeRouteSeo("/small-business", "startup")).toEqual({
      canonical: "/small-business",
      noindex: true,
      inSitemap: false,
    });
  });

  it("leaves every other page alone", () => {
    expect(homeRouteSeo("/terms", "smb")).toEqual({
      canonical: "/terms",
      noindex: false,
      inSitemap: true,
    });
  });

  it("lets a page name another page as its canonical, and mark itself noindex", () => {
    const duplicate = pageMetadata({
      title: "T",
      description: "D",
      path: "/small-business",
      canonicalPath: "/",
    });
    expect(duplicate.alternates?.canonical).toBe("/");
    expect(duplicate.robots).toBeUndefined();
    // The social card stays the page's own.
    expect(JSON.stringify(duplicate.openGraph)).toContain("/og/small-business.png");

    const hidden = pageMetadata({ title: "T", description: "D", path: "/startups", noindex: true });
    expect(hidden.alternates?.canonical).toBe("/startups");
    expect(hidden.robots).toEqual({ index: false, follow: true });
  });
});

describe("small business offer JSON-LD", () => {
  it("prices the Lead Leak Check as a one-time service", () => {
    expect(smbOfferJsonLd(leakCheck)).toMatchObject({
      "@type": "Service",
      name: "Lead Leak Check",
      url: "https://paradigmshiftdev.io/lead-leak-check",
      offers: { "@type": "Offer", price: 495, priceCurrency: "USD" },
    });
    expect(
      (smbOfferJsonLd(leakCheck).offers as Record<string, unknown>).priceSpecification,
    ).toBeUndefined();
  });

  it("prices the Watch Plan by the month", () => {
    expect(smbOfferJsonLd(watchPlan)).toMatchObject({
      offers: { price: 297, priceSpecification: { unitCode: "MON", price: 297 } },
    });
  });
});
