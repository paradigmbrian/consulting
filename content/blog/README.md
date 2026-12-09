# How to add a blog post

A post is one folder: `content/blog/<slug>/index.mdx`. Its images, PDFs and other
files go in the same folder. The folder name is the URL: `content/blog/ai-cost-checklist/`
becomes `/blog/ai-cost-checklist`. Use lower-case words joined by hyphens.

## Steps

1. Make the folder and `index.mdx`. Copy the frontmatter below.
2. Write the post. Start headings at `##` (the page shows the title as the `#` heading).
3. Run `npm run dev` and open `http://localhost:3000/blog/<slug>`. Drafts show there with a DRAFT banner.
4. If the post has a mermaid diagram, run `npm run blog:prepare` and commit the new
   files in `content/blog/<slug>/.diagrams/`. (`npm run dev` and `npm run build` run it too.)
5. Commit and push a branch. The Netlify deploy preview shows the draft.
6. To publish: set `draft: false`, check the `date`, and merge.

`style-guide/` is a draft that uses every element below. Use it as a working example.

## Frontmatter

```yaml
---
title: "Tag every AI call with the feature it belongs to"
description: "One to two sentences, 70 to 160 characters. Used for the meta description and the list page."
date: 2027-01-05        # publish date
updated: 2027-02-01     # optional
draft: true             # true = never in production. A post is a draft until this is false.
tags: [ai-costs]        # optional
hero: ./hero.png        # optional hero image in this folder
heroAlt: "What the hero image shows"   # required if hero is set
image: ./social.png     # optional 1200x630 social image; otherwise a card is generated
canonical: "https://example.com/original"   # optional; defaults to this post's own URL
toc: true               # optional table of contents
---
```

Rules the build enforces (it fails with a message that names the post):

- `title`, `description` and `date` are required. `description` must be 70 to 160 characters.
- No emoji in the title (the generated social card cannot draw them).
- A typo in a key (`titel:`) is an error.
- `draft: true`, or a `date` in the future: the post is in local dev and deploy previews only.
  Production has no page, no list entry, no sitemap entry and no RSS entry for it.
- A future-dated post goes live on the first deploy on or after its date. The site is
  static, so it does not appear by itself at midnight.
- "Blog" appears in the header and footer only when at least one post is live.

## Text

Normal markdown: paragraphs, **bold**, *italic*, links, lists (nested one level), block
quotes (`>`), `inline code`, a horizontal rule (`---`), and GitHub tables.

- External links open in a new tab automatically.
- Each `##` and `###` heading gets a `#` link on hover. The address is the heading text:
  `### 6. Tag every AI call` becomes `#6-tag-every-ai-call`.
- Footnotes, for sources:

  ```md
  Costs fell by half.[^source]

  [^source]: Name of the source, [link](https://example.com).
  ```

- Code blocks get syntax highlighting and a copy button. Name the language:

  ````md
  ```ts
  const total = calls.reduce((sum, c) => sum + c.cost, 0);
  ```
  ````

- A wide table scrolls inside its own box on a phone. No extra markup needed.

## Images

Put the file in the post folder and use a relative path. **Alt text is required**: the
build fails without it. A reader can tap an image to open it at full size.

```md
![Bar chart of AI cost by feature](./cost-by-feature.png)
```

With a caption, or wider than the text (up to about 960px):

```mdx
<Figure
  src="./architecture.png"
  alt="Three services send traces to one collector"
  caption="One collector for every service."
  wide
/>
```

A static chart is an SVG or PNG in a `<Figure>`.

Use PNG for a graphic with text in the site's fonts: an SVG shown as an image cannot
load them. Keep the source of a made graphic in a `_source/` folder inside the post
folder. Anything in a folder whose name starts with `_` is committed but never published.
`2027-ai-checklist/_source/render.ts` is a working example: HTML templates drawn to PNG
with Playwright (`npx tsx content/blog/2027-ai-checklist/_source/render.ts`).

## Diagrams (mermaid)

Write a mermaid code block. Give it a `title`: it is the caption and the text a screen
reader reads.

````md
```mermaid title="A request goes through the cache before the model"
flowchart LR
  A[User request] --> B{In the cache?}
  B -- Yes --> C[Return saved answer]
  B -- No --> D[Call the model]
```
````

Add `stack` to a left-to-right flowchart (`flowchart LR`) and a phone gets a second,
top-to-bottom drawing instead of a sideways scroll:

````md
```mermaid stack title="A request goes through the cache before the model"
flowchart LR
  A --> B
```
````

Diagrams are drawn to SVG files on your machine, not on Netlify and not in the reader's
browser. After you add or change a diagram:

```sh
npm run blog:prepare      # draws missing diagrams into content/blog/<slug>/.diagrams/
git add content/blog      # commit them with the post
```

The first time, the script may ask you to run `npx playwright install chromium`. If you
forget to commit a diagram, the Netlify build fails and tells you which post.
Colours come from `src/lib/blog/diagrams.ts`.

## Interactive charts

```mdx
<Chart
  type="bar"
  title="AI cost per month by feature (USD)"
  caption="Example numbers."
  xKey="month"
  yKeys={["Search", "Support"]}
  data={[
    { month: "Jan", Search: 420, Support: 1300 },
    { month: "Feb", Search: 510, Support: 1650 },
  ]}
/>
```

`type` is `"bar"` or `"line"`. `yKeys` takes one to four series. Use one unit per chart
(do not mix dollars and milliseconds). The title, caption and a table of the numbers are
in the page before JavaScript loads.

## Video

```mdx
<YouTube id="VIDEO_ID" title="What the video is about" />
```

`id` is the part after `v=` in the YouTube address. The page shows a cover with a play
button and loads the player only after a click. For a cover image, add
`poster="./cover.jpg"` (a file in the post folder).

Before the first live post with a video, add YouTube to the Privacy Policy.

## Blocks

Leave a blank line after the opening tag and before the closing tag, so the markdown
inside is read as markdown.

```mdx
<Callout type="note" title="Optional title">

A boxed aside. `type` is `note`, `tip`, `warning` or `example`.
Use `example` for made-up numbers: it is labeled "Example".

</Callout>

<KeyTakeaways>

- One line each.
- Three to five items.

</KeyTakeaways>

<Checklist title="Optional title">

1. A numbered list gets number badges.
2. A bulleted list (`-`) gets check boxes instead.

</Checklist>

<Download href="./checklist.pdf" label="Download the printable checklist" />

<ScorecardCTA />
```

The scorecard box is added at the end of every post automatically. Use `<ScorecardCTA />`
only for a second one in the middle of a long post.

## What is added for you

Reading time, the author line, share links, previous and next links, the social card
(1200x630, at `/og/blog-<slug>.png`), meta tags, Article structured data, the sitemap
entry, the RSS entry (`/blog/rss.xml`) and the `llms.txt` entry.
