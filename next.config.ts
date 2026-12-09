import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  // Static export has no image optimizer of its own. The loader sends
  // next/image to the Netlify Image CDN on Netlify and to the plain file
  // everywhere else (see src/lib/imageLoader.ts).
  images: { loader: "custom", loaderFile: "./src/lib/imageLoader.ts" },
};

export default config;
