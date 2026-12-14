import type { Metadata } from "next";
import { BLOG_AUTHOR_NAME, BLOG_RSS_PATH, BLOG_TITLE, blogPostPath } from "../data/blog";
import { activeCampaign, campaigns, type Campaign } from "../data/campaign";
import { servicePath, type Service } from "../data/services";
import { SCORECARD_PATH } from "../data/scorecard";
import { SMALL_BUSINESS_PATH, smallBusiness } from "../data/smallBusiness";
import {
  LEAD_CATCH_SETUP_PATH,
  LEAD_LEAK_CHECK_PATH,
  WATCH_PLAN_PATH,
  type SmbOffer,
} from "../data/smbOffers";
import {
  COMPANY_LINKEDIN_URL,
  OWNER_NAME,
  SITE_NAME,
  SITE_SHORT_NAME,
  SITE_URL,
} from "../data/site";
import { LEGAL_NAME } from "../data/terms";
import { workflowDemoPath, workflowPath } from "../data/workflowPaths";
import type { PublishedWorkflow } from "../data/workflows";
import { isPublished, type Post } from "./blog/posts";

type JsonLd = Record<string, unknown>;

const CONTEXT = "https://schema.org";
const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const PERSON_ID = `${SITE_URL}/#founder`;

export const absoluteUrl = (path: string): string =>
  path === "/" ? SITE_URL : `${SITE_URL}${path}`;

/** "/services/x" → "services-x"; "/" → "home". The OG route serves `<name>.png`. */
export const ogName = (path: string): string =>
  path === "/" ? "home" : path.slice(1).replaceAll("/", "-");

export const ogImagePath = (path: string): string => `/og/${ogName(path)}.png`;

export interface PageMeta {
  title: string;
  description: string;
  path: string;
  /** Use `title` as the entire <title>, without the site suffix. */
  absoluteTitle?: boolean;
  /** The canonical URL when it is another page: a campaign home that "/" also shows. */
  canonicalPath?: string;
  /** Keep the page out of search results: the inactive campaign's home. */
  noindex?: boolean;
}

export interface HomeRouteSeo {
  canonical: string;
  noindex: boolean;
  inSitemap: boolean;
}

/**
 * The search rules of the three home routes. "/" shows the active campaign's
 * home. That campaign's own route (/small-business or /startups) is the same
 * page, so it names "/" as its canonical. The other campaign's home stays
 * live but is noindex while it is inactive. Neither is in the sitemap. Every
 * page of the campaign that is not active (its offer or service pages, its
 * use cases and demos, its scorecard) is also noindex and out of the sitemap
 * (Brian, 14 Dec 2026). Pages stay live either way. `active` exists so a test
 * can check both.
 */
/**
 * The pages that belong to one campaign, by path prefix. The blog, /terms,
 * /privacy and "/" belong to neither and are always indexed.
 */
const CAMPAIGN_PATHS: Record<Campaign, string[]> = {
  startup: ["/services/", SCORECARD_PATH],
  smb: [LEAD_LEAK_CHECK_PATH, LEAD_CATCH_SETUP_PATH, WATCH_PLAN_PATH, `${SMALL_BUSINESS_PATH}/`],
};

const ownerOf = (path: string): Campaign | undefined =>
  (Object.keys(CAMPAIGN_PATHS) as Campaign[]).find((campaign) =>
    CAMPAIGN_PATHS[campaign].some((p) => (p.endsWith("/") ? path.startsWith(p) : path === p)),
  );

export const routeSeo = (path: string, active: Campaign = activeCampaign): HomeRouteSeo => {
  const home = Object.values(campaigns).find((c) => c.homePath === path);
  if (home) {
    return home.key === active
      ? { canonical: "/", noindex: false, inSitemap: false }
      : { canonical: path, noindex: true, inSitemap: false };
  }
  // A page of the campaign that is not active: live, but out of search.
  const owner = ownerOf(path);
  const hidden = owner !== undefined && owner !== active;
  return { canonical: path, noindex: hidden, inSitemap: !hidden };
};

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  canonicalPath,
  noindex = false,
}: PageMeta): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_SHORT_NAME}`;
  // The campaign switch decides indexing; a page can only add noindex, not remove it.
  const hidden = noindex || routeSeo(path).noindex;
  const image = { url: ogImagePath(path), width: 1200, height: 630, alt: title };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: canonicalPath ?? path },
    ...(hidden ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      type: "website",
      locale: "en_US",
      url: path,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
    },
  };
}

interface UseCaseMeta {
  title: string;
  description: string;
  absoluteTitle: boolean;
}

/** The longest <title> we ship. A search result cuts a longer one. */
const TITLE_MAX = 60;

/**
 * The search title is Brian's wording, so it is never shortened. When it
 * would pass TITLE_MAX with " | Paradigm Shift" after it, the suffix goes.
 */
export const workflowMeta = (w: PublishedWorkflow): UseCaseMeta => ({
  title: w.seoTitle,
  description: w.metaDescription,
  absoluteTitle: `${w.seoTitle} | ${SITE_SHORT_NAME}`.length > TITLE_MAX,
});

/** A demo is titled by the plain name: the use-case page owns the search title. */
export const demoMeta = (w: PublishedWorkflow): UseCaseMeta => ({
  title: `Demo: ${w.label}`,
  description: w.demoDescription,
  absoluteTitle: false,
});

export const organizationJsonLd = (): JsonLd => ({
  "@context": CONTEXT,
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: SITE_NAME,
  alternateName: SITE_SHORT_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/favicon/ps-favicon-512.png`,
  // What the company sells right now: the active campaign's line.
  description: campaigns[activeCampaign].homeDescription,
  sameAs: [COMPANY_LINKEDIN_URL],
  founder: { "@id": PERSON_ID },
});

/** Brian. The employer is deliberately absent: this is his own company. */
export const personJsonLd = (): JsonLd => ({
  "@context": CONTEXT,
  "@type": "Person",
  "@id": PERSON_ID,
  name: OWNER_NAME,
  url: SITE_URL,
  worksFor: { "@id": ORGANIZATION_ID },
});

export const websiteJsonLd = (): JsonLd => ({
  "@context": CONTEXT,
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE_NAME,
  url: SITE_URL,
  publisher: { "@id": ORGANIZATION_ID },
});

export const serviceJsonLd = (s: Service): JsonLd => ({
  "@context": CONTEXT,
  "@type": "Service",
  name: s.name,
  description: s.metaDescription,
  url: absoluteUrl(servicePath(s.slug)),
  provider: { "@id": ORGANIZATION_ID },
  audience: { "@type": "Audience", audienceType: s.eyebrow.replace(/^For /, "") },
  offers: {
    "@type": "Offer",
    price: s.price,
    priceCurrency: "USD",
    ...(s.billing === "month"
      ? {
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: s.price,
            priceCurrency: "USD",
            unitCode: "MON",
          },
        }
      : {}),
  },
});

/** The small business home. Each offer page carries its own priced Offer. */
export const smallBusinessJsonLd = (): JsonLd => ({
  "@context": CONTEXT,
  "@type": "Service",
  name: smallBusiness.name,
  description: campaigns.smb.homeDescription,
  url: absoluteUrl(smallBusiness.path),
  provider: { "@id": ORGANIZATION_ID },
  audience: {
    "@type": "Audience",
    audienceType: smallBusiness.eyebrow.replace(/^For /, ""),
  },
});

/** One small business offer page: a priced service. The Watch Plan is priced by the month. */
export const smbOfferJsonLd = (offer: SmbOffer): JsonLd => ({
  "@context": CONTEXT,
  "@type": "Service",
  name: offer.name,
  description: offer.metaDescription,
  url: absoluteUrl(offer.path),
  provider: { "@id": ORGANIZATION_ID },
  audience: {
    "@type": "Audience",
    audienceType: smallBusiness.eyebrow.replace(/^For /, ""),
  },
  offers: {
    "@type": "Offer",
    price: offer.price,
    priceCurrency: "USD",
    ...(offer.priceUnit === "/month"
      ? {
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: offer.price,
            priceCurrency: "USD",
            unitCode: "MON",
          },
        }
      : {}),
  },
});

/** Stats are deliberately absent: no figure travels without its source. */
export const workflowJsonLd = (w: PublishedWorkflow): JsonLd => ({
  "@context": CONTEXT,
  "@type": "Service",
  name: w.seoTitle,
  description: w.metaDescription,
  url: absoluteUrl(workflowPath(w.slug)),
  provider: { "@id": ORGANIZATION_ID },
});

export const faqJsonLd = (faq: { q: string; a: string }[]): JsonLd => ({
  "@context": CONTEXT,
  "@type": "FAQPage",
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
});

export const breadcrumbJsonLd = (
  items: { name: string; path: string }[],
): JsonLd => ({
  "@context": CONTEXT,
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

const automationsCrumbs = (): { name: string; path: string }[] => [
  { name: "Home", path: "/" },
  { name: smallBusiness.name, path: smallBusiness.path },
];

export const workflowBreadcrumb = (w: PublishedWorkflow): JsonLd =>
  breadcrumbJsonLd([
    ...automationsCrumbs(),
    { name: w.label, path: workflowPath(w.slug) },
  ]);

export const demoBreadcrumb = (w: PublishedWorkflow): JsonLd =>
  breadcrumbJsonLd([
    ...automationsCrumbs(),
    { name: w.label, path: workflowPath(w.slug) },
    { name: "Demo", path: workflowDemoPath(w.slug) },
  ]);

/** The RSS feed, linked from the head of every blog page. */
const feedAlternate = { "application/rss+xml": [{ url: BLOG_RSS_PATH, title: `${SITE_SHORT_NAME} ${BLOG_TITLE}` }] };

export function blogIndexMetadata(meta: PageMeta): Metadata {
  const base = pageMetadata(meta);
  return { ...base, alternates: { ...base.alternates, types: feedAlternate } };
}

/**
 * A post's head. The social image is the post's own `image` when it has one,
 * otherwise the generated card. A draft or future-dated post only exists in
 * dev and deploy previews; it is marked noindex all the same.
 */
export function postMetadata(post: Post): Metadata {
  const path = blogPostPath(post.slug);
  const base = pageMetadata({ title: post.title, description: post.description, path });
  const imageUrl = post.image ? `${path}/${post.image.replace(/^\.\//, "")}` : ogImagePath(path);
  const image = { url: imageUrl, width: 1200, height: 630, alt: post.title };
  return {
    ...base,
    alternates: { canonical: post.canonical ?? path, types: feedAlternate },
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      images: [image],
    },
    twitter: { ...base.twitter, images: [image.url] },
    ...(isPublished(post) ? {} : { robots: { index: false, follow: false } }),
  };
}

/** No job title, no employer, no profile link: first name only (Brian, 9 Dec 2026). */
export const articleJsonLd = (post: Post): JsonLd => {
  const path = blogPostPath(post.slug);
  return {
    "@context": CONTEXT,
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    image: absoluteUrl(post.image ? `${path}/${post.image.replace(/^\.\//, "")}` : ogImagePath(path)),
    author: { "@type": "Person", name: BLOG_AUTHOR_NAME },
    publisher: {
      "@type": "Organization",
      name: LEGAL_NAME,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/favicon/ps-favicon-512.png` },
    },
  };
};
