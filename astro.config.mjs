// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

// Served from GitHub Pages as a project site: https://codestrate.github.io/wefty-site/
export default defineConfig({
  site: "https://codestrate.github.io",
  base: "/wefty-site",
  integrations: [
    starlight({
      title: "Wefty",
      description:
        "See and edit the memory and sessions your coding agents already have, and when one agent stops, let another pick the work up.",
      logo: { src: "./src/assets/icon.png" },
      favicon: "/favicon.png",
      customCss: ["./src/styles/global.css"],
      social: [{ icon: "github", label: "GitHub", href: "https://github.com/CodeStrate/Wefty" }],
      editLink: { baseUrl: "https://github.com/CodeStrate/wefty-site/edit/main/" },
      lastUpdated: true,
      sidebar: [
        {
          label: "Start here",
          items: [
            { label: "Install", slug: "docs/install" },
            { label: "First run", slug: "docs/first-run" },
          ],
        },
        {
          label: "Using Wefty",
          items: [
            { label: "The library", slug: "docs/library" },
            { label: "Reading a session", slug: "docs/sessions" },
            { label: "Handoff and continue", slug: "docs/handoff" },
            { label: "The terminal dock", slug: "docs/terminal" },
            { label: "Memories", slug: "docs/memories" },
          ],
        },
        {
          label: "Help",
          items: [
            { label: "Privacy", slug: "docs/privacy" },
            { label: "Troubleshooting", slug: "docs/troubleshooting" },
            { label: "Changelog", link: "/changelog/" },
          ],
        },
      ],
    }),
    react(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
