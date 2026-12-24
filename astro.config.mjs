// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import sitemap from "@astrojs/sitemap";
import starlightSidebarTopics from "starlight-sidebar-topics";
import { laden } from "./src/laden.ts";

// https://astro.build/config
export default defineConfig({
  site: "https://www.groveld.com",
  // TinaCMS zet een oude zod bovenin node_modules; bundelen zorgt dat de statuspagina's die van Astro krijgen.
  vite: { environments: { prerender: { resolve: { noExternal: ["zod"] } } } },
  integrations: [
    // Losse foutpagina's horen niet in zoekmachines; het overzicht op /status/ wel.
    sitemap({ filter: (pagina) => !/\/status\/\d+\/$/.test(pagina) }),
    starlight({
      plugins: [
        // Elke lade is een map in src/content/docs met een eigen zijbalk.
        // Nieuwe notities en submappen verschijnen vanzelf.
        starlightSidebarTopics(
          laden.map((lade) => ({
            label: lade.label,
            link: `/${lade.map}/`,
            icon: lade.icon,
            items: [{ label: lade.label, items: [{ autogenerate: { directory: lade.map } }] }],
          })),
        ),
      ],
      title: "Groveld",
      description: "Dingen die Martin Groeneveld heeft uitgezocht.",
      locales: { root: { label: "Nederlands", lang: "nl" } },
      logo: { src: "./src/assets/logo-red.svg", alt: "" },
      favicon: "/favicon.svg",
      head: [
        { tag: "link", attrs: { rel: "manifest", href: "/site.webmanifest" } },
        { tag: "meta", attrs: { name: "theme-color", content: "#051b4a" } },
        { tag: "meta", attrs: { property: "og:image", content: "https://www.groveld.com/deelafbeelding.png" } },
        { tag: "meta", attrs: { property: "og:image:width", content: "1200" } },
        { tag: "meta", attrs: { property: "og:image:height", content: "630" } },
        { tag: "meta", attrs: { property: "og:image:alt", content: "Groveld: uitgezocht en opgeborgen" } },
        { tag: "link", attrs: { rel: "icon", href: "/favicon.ico", sizes: "32x32" } },
        { tag: "link", attrs: { rel: "apple-touch-icon", href: "/apple-touch-icon.png" } },
        { tag: "link", attrs: { rel: "alternate", type: "application/atom+xml", title: "Groveld", href: "/feed.xml" } },
      ],
      customCss: [
        "@fontsource-variable/atkinson-hyperlegible-next",
        "@fontsource/share-tech-mono",
        "./src/styles/site.css",
      ],
      components: {
        Header: "./src/components/Header.astro",
        Hero: "./src/components/Hero.astro",
        ThemeSelect: "./src/components/ThemeSelect.astro",
        PageTitle: "./src/components/PageTitle.astro",
        MarkdownContent: "./src/components/MarkdownContent.astro",
        Footer: "./src/components/Footer.astro",
      },
      editLink: {
        baseUrl: "https://github.com/groveld/groveld-astro-starlight/edit/main",
      },
      social: [
        { icon: "github", label: "GitHub", href: "https://github.com/groveld" },
      ],
      pagination: false,
      // De 404 staat in src/pages/404.astro.
      disable404Route: true,
    }),
  ],
});
