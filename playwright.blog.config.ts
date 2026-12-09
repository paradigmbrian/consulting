import { defineConfig } from "@playwright/test";
import base from "./playwright.config";

/**
 * The blog's draft posts, as a Netlify deploy preview builds them. BLOG_DRAFTS=1
 * makes the build include drafts (see src/lib/blog/posts.ts); the main config
 * builds without it, like production. `npm run e2e` runs this one FIRST, so the
 * out/ folder it leaves behind is always the production build.
 */
export default defineConfig({
  ...base,
  testDir: "./e2e/blog-drafts",
  testIgnore: [],
  reporter: [["list"]],
  webServer: {
    command: "BLOG_DRAFTS=1 npm run build && npm run preview",
    url: "http://localhost:4173",
    reuseExistingServer: false,
    timeout: 240_000,
  },
});
