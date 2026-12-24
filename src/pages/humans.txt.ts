import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) =>
  new Response(`/* MAKER */
Naam: Martin Groeneveld
Contact: ${new URL("/contact/", site)}
GitHub: https://github.com/groveld

/* SITE */
Taal: Nederlands, oudere notities in het Engels
Gemaakt met: Astro, Starlight
Lettertypen: Atkinson Hyperlegible Next, Share Tech Mono
`);
