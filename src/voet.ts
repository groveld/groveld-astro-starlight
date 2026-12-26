/** De inhoud van de voet, voor de site (Voet.astro) en voor de feeds en de sitemap (xmlpagina.ts). */
export const voetlinks = [
  { href: "/contact/", label: "Contact" },
  { href: "/privacy/", label: "Privacy" },
  { href: "/terms/", label: "Voorwaarden" },
  { href: "/feed.xml", label: "Feed" },
  { href: "https://github.com/groveld", label: "GitHub" },
] as const;

export const voettekst = "Uitgezocht en opgeborgen door Martin Groeneveld";
