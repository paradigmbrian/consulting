# Site handoff prompt: build the blog at /blog

*v2, Dec 9, 2026 (blog only, no real posts) · paste everything below the line into your site session*
Related: [[systems-website]] · [[2027-ai-checklist-long-piece]] (the first post, added in a later step)

---

You're building a blog for my consulting site, https://paradigmshiftdev.io/ (Paradigm Shift Software Development LLC, Next.js on Netlify). This change is only the blog itself: the pages, the post template, and support for every kind of content a post can contain. **No real posts yet.** The first article gets added in a separate change after this one is merged. Work on a branch, open a PR, and send me the Netlify deploy preview. **Don't merge or deploy to production until I say so.**

**Rules for all copy and metadata:** never call me a "staff engineer" or give any job title, and never name an employer (page text, alt text, meta tags, author fields). No photo of me; use the Paradigm Shift logo mark wherever an author image would go. The author name is "Brian, Paradigm Shift". Never link to my personal LinkedIn profile. Social links go to the company LinkedIn page, @paradigmbrian on X and the YouTube channel only. The tagline stays "from an engineer who ships it." No emoji.

**Style:** match the live site exactly. Reuse the existing layout, header, footer, Space Grotesk headings, Inter body, colors and the amber CTA button style. No new fonts or colors. Post bodies use a comfortable reading width (about 680 to 720px). Visuals may break out wider (up to about 960px) where noted.

## 1. What the posts will be

Posts are long-form, practical pieces for startup founders and CTOs: AI strategy, AI costs, and seeing inside your AI. They're typically 1,000 to 2,000 words, often built as a numbered checklist or step-by-step guide with section headings. They're plain and readable, more like a good engineering blog than a marketing site. Every post ends with a call to action for the free scorecard. A typical post looks like this, top to bottom:

1. Title, short description, date, reading time, author line
2. A hero visual (optional), usually a one-image summary like a checklist graphic
3. An intro of two or three paragraphs
4. Sections with `##` headings, and numbered items under them with `###` headings ("### 6. Tag every AI call with the feature it belongs to")
5. Diagrams, charts and example graphics placed inside the sections they explain
6. Sometimes a callout box ("Where to start", "Example numbers") or a key-takeaways box
7. A closing paragraph, then the scorecard CTA box

## 2. Content elements to support

Every element below must look good in the site's style, work at 375px wide with no horizontal page scroll, and be usable from markdown or a simple MDX component. Writing a post should never need custom code.

**Text**
- Headings `##` and `###`, with anchor links (hover shows a # link to copy, so I can link to "item 6" directly)
- Paragraphs, bold, italic, inline links (external links open in a new tab with `rel="noopener"`)
- Bulleted and numbered lists, nested one level
- Block quotes
- Inline code and fenced code blocks with syntax highlighting and a copy button
- Tables (GitHub-flavored markdown). Wide tables scroll inside their own box on a phone.
- Horizontal rule as a section break
- Footnotes (GFM footnotes), for sources

**Visuals**
- **Images:** standard markdown image syntax with relative paths to the post's folder. Render them with `next/image` (or Netlify Image CDN) so they're responsive and lazy loaded. Alt text is required: fail the build, or at least warn loudly, if an image has none. Tapping an image opens it full size.
- **`<Figure src alt caption wide? />`:** an image, chart or diagram with a caption underneath. `wide` lets it break out to about 960px on desktop.
- **Diagrams:** fenced ```` ```mermaid ```` code blocks render to **SVG at build time** (for example `rehype-mermaid` with Playwright, or `@mermaid-js/mermaid-cli`), so visitors never download the mermaid library. Diagrams must match the site's theme (and dark mode, if the site has one) and scale down on a phone. Wide ones scroll inside their own box. Each needs a text alternative: support an optional caption or title. If the diagram renderer can't run in the Netlify build, fall back to a script I run locally that renders diagrams to SVG files before committing, and tell me how to use it.
- **Static charts:** SVG or PNG images in a `<Figure>`. Nothing special needed beyond the above.
- **Interactive charts:** one MDX component, `<Chart type="bar|line" data={...} xKey yKeys title caption />`, using one small chart library that fits the stack (Recharts is fine). Site colors, readable labels and tooltips, works on a phone. It must render a static fallback (or at least its title and caption) in the HTML, so the page isn't empty before JavaScript loads. Load the chart code only on posts that use it.
- **Video:** `<YouTube id="..." title="..." />`, a lite embed that shows a thumbnail first and loads the player only on click (for example `lite-youtube-embed`). Our channel is youtube.com/@paradigmbrian.

**Blocks**
- **`<Callout type="note|tip|warning|example" title="...">`**: a boxed aside. The "example" type is for made-up numbers and should be visibly labeled "Example".
- **`<KeyTakeaways>`**: a short boxed list, used near the top or the end of a post.
- **`<Checklist>`**: a styled numbered or checkbox list for summary checklists (display only, not interactive).
- **`<Download href="..." label="..." />`**: a button for a PDF or file in the post folder (for example a printable checklist later).
- **`<ScorecardCTA />`**: the end-of-post box (below). It's added automatically to every post, and can also be placed mid-post.

## 3. Content setup

1. Check which router the site uses (App Router or Pages Router) and follow its conventions. Tell me which in your summary.
2. Posts live in `content/blog/<slug>/index.mdx`, with that post's images, charts and files in the same folder. (`public/blog/<slug>/` is fine if it fits the setup better. Tell me which.)
3. Use **MDX** (`next-mdx-remote` or `@next/mdx`, whichever fits the router) with GitHub-flavored markdown, footnotes, heading anchors and syntax highlighting.
4. Frontmatter for each post:
   ```yaml
   title: ""
   description: ""        # 1 to 2 sentences, used for meta and the list page
   date: 2027-01-05       # publish date
   updated:               # optional
   draft: true            # true = never in production
   tags: []               # optional
   hero: ""               # optional hero image in the post folder
   heroAlt: ""            # required if hero is set
   image: ""              # optional social image; falls back to the generated card
   canonical: ""          # optional, defaults to this post's own URL
   toc: false             # optional table of contents
   ```
5. **Drafts:** posts with `draft: true` show in local dev and Netlify deploy previews with a visible "DRAFT" banner. Production builds leave them out completely: no page, no list entry, no sitemap or RSS entry. Posts with a future `date` are left out too.
6. **Table of contents:** when `toc: true`, show a list of the `##` and `###` headings: a sticky sidebar on wide screens, and a collapsible "On this page" box at the top on phones.
7. Write a short `content/blog/README.md` on how to add a post: the folder, the frontmatter, and how to use each component, with one example of each.

## 4. Pages

1. **`/blog`** list page. Heading "Blog", with a one-line intro: "Plain-English notes on AI strategy, AI costs, and seeing inside your AI, for startup founders and CTOs." Each post appears as a card or row with title, date, description, reading time and its hero image if it has one, newest first. If there are no published posts, show "First post coming soon" with a link to the scorecard.
2. **`/blog/<slug>`** post page. Title, description, date (plus "Updated" date if set), reading time, author line "Brian, Paradigm Shift" with the logo mark, the hero (if set), the table of contents (if set), the body, then:
   - **Scorecard CTA box** at the end of every post:
     - Heading: **"Where does your startup stand?"**
     - Text: "The free Startup AI Scorecard covers strategy, cost and production readiness in 20 yes/no questions. About 5 minutes."
     - Primary button (amber): **"Take the free scorecard"** → `/scorecard`
     - Quieter link under it: "Rather talk it through? Book a free 20-minute call" → `https://calendly.com/brian-paradigmshiftdev/ai-strategy-call-20-min`
   - **Share links**: plain text links to share on LinkedIn and X, plus "Copy link". No third-party share scripts or trackers.
   - Previous/next post links, when there are other published posts.
3. **Navigation:** add "Blog" to the header nav and footer, but only when at least one published (non-draft) post exists in production. Until then there's no Blog link on the live site.

## 5. SEO and sharing

1. Each post page: `<title>` "<post title> | Paradigm Shift", meta description, canonical URL (frontmatter `canonical` or the post's own URL), Open Graph and Twitter card tags (`summary_large_image`), and `Article` JSON-LD (headline, datePublished, dateModified, author name "Brian", publisher "Paradigm Shift Software Development LLC" with the logo).
2. **Generated social image:** a 1200×630 branded card for each post, made at build time (Next.js `opengraph-image`/`ImageResponse` or a build script), with the post title, "Paradigm Shift" and the logo mark in the site's colors. If a post sets `image`, use that instead.
3. Add published posts to the sitemap (create one if there isn't one), and add an RSS feed at `/blog/rss.xml` linked from the page head.
4. Every post page must be static HTML in the build output. The article text must be in the page source, not loaded by JavaScript.

## 6. A test post that uses every element

So I can check everything on the preview, add **one** post, `content/blog/style-guide/index.mdx`, with `draft: true` (so it never reaches production) and `toc: true`. Use placeholder text that clearly reads as a test ("This is a sample paragraph..."), and include at least one of every element from section 2:
- a hero image, a normal image, a wide `<Figure>` with a caption
- a mermaid flowchart, a mermaid sequence diagram (to test a wide one), and a static SVG chart
- a `<Chart>` bar chart and a line chart with obviously fake sample data labeled "Sample data"
- a `<YouTube>` embed (any public video id from @paradigmbrian, or a placeholder id)
- one of each `<Callout>` type, `<KeyTakeaways>`, `<Checklist>`, `<Download>` (a small placeholder PDF), and a mid-post `<ScorecardCTA />`
- a table, a code block, a block quote, lists, footnotes, `##` and `###` headings

Use simple generated placeholder images (solid-color SVGs with labels are fine). No stock photos, no AI-generated art.

## How to work

- Branch and PR, then send me the Netlify deploy preview. **Don't deploy to production.**
- On the deploy preview, confirm:
  - `/blog` lists the style-guide post with the DRAFT banner, and `/blog/style-guide` renders every element correctly on desktop and at 375px wide, with no horizontal page scroll.
  - The mermaid diagrams are inline SVGs. There's no mermaid script in the network tab.
  - The `<Chart>` code loads only on the style-guide post, not on other pages.
  - The YouTube embed loads the player only after a click.
  - The page source contains the post text, title, description, canonical, OG tags and JSON-LD.
  - The generated social image opens at its URL and shows the post title.
  - The CTA button goes to `/scorecard`, and the call link goes to the `-20-min` Calendly event.
- Also confirm that a **production** build leaves the style-guide post out completely: no page, no list entry, no sitemap or RSS entry, and no Blog link in the nav.
- Run Lighthouse on `/blog/style-guide` in the preview and tell me the Performance and Accessibility scores (aim for 90+).
- Search the built HTML for "staff" and make sure it doesn't appear anywhere.
- At the end, tell me: the router used, where post files and images go, which diagram and chart approach you used, the short steps for adding a post (or point me to the README), and the deploy preview link.
