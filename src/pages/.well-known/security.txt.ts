import type { APIRoute } from "astro";

/** RFC 9116. Verloopt een jaar na de laatste keer bouwen; elke deploy verlengt de datum. */
export const GET: APIRoute = ({ site }) => {
  const verloopt = new Date();
  verloopt.setUTCHours(0, 0, 0, 0);
  verloopt.setUTCDate(verloopt.getUTCDate() + 364);
  return new Response(`Contact: ${new URL("/contact/", site)}
Expires: ${verloopt.toISOString().replace(".000Z", "Z")}
Preferred-Languages: nl, en
Canonical: ${new URL("/.well-known/security.txt", site)}
`);
};
