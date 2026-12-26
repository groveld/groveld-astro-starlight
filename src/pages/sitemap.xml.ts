import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { laden } from "../laden";
import { pagina, stijlblad, x } from "../xmlpagina";

/** Pagina's buiten src/content/docs. De losse foutpagina's horen niet in zoekmachines. */
const los = [{ pad: "/status/", titel: "Statuscodes", taal: "nl" }];

/**
 * De sitemap. Zoekmachines lezen de `url`-elementen; een browser toont alleen het XHTML-blok,
 * zie xmlpagina.ts. Dat blok moet vóór de eerste `url` staan: alleen daar staat het schema het toe.
 */
export const GET: APIRoute = async ({ site }) => {
  const docs = (await getCollection("docs", (n) => !n.data.draft)).map(({ id, data, filePath }) => ({
    pad: id === "index" ? "/" : `/${id}/`,
    titel: data.title,
    taal: data.taal,
    map: filePath?.match(/\/docs\/([^/]+)\//)?.[1],
  }));
  const paginas = [...docs, ...los.map((p) => ({ ...p, map: undefined }))].sort(
    // De pagina van de lade zelf eerst, daarna de notities op adres.
    (a, b) => Number(b.pad === `/${b.map}/`) - Number(a.pad === `/${a.map}/`) || a.pad.localeCompare(b.pad),
  );
  const groepen = [
    ...laden.map(({ map, label }) => ({ label, paginas: paginas.filter((p) => p.map === map) })),
    { label: "Overig", paginas: paginas.filter((p) => !laden.some(({ map }) => map === p.map)) },
  ];
  const url = (pad: string) => x(new URL(pad, site).href);

  const xml = `<?xml version="1.0" encoding="utf-8"?>
${stijlblad}
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:h="http://www.w3.org/1999/xhtml">
${pagina(
  "Groveld | sitemap",
  `    <h:main>
      <h:h1>Sitemap</h:h1>
      <h:p class="uitleg">Dit zijn alle ${paginas.length} pagina's van de site. Zoekmachines lezen deze lijst om niets over te slaan.</h:p>
      <h:p class="adres">${url("/sitemap.xml")}</h:p>
      ${groepen
        .map(
          ({ label, paginas }) => `<h:h2>${x(label)}</h:h2>
      <h:ul>
        ${paginas
          .map(
            ({ pad, titel, taal }) =>
              `<h:li><h:a href="${x(pad)}" lang="${taal}">${x(titel)}</h:a><h:span class="pad">${x(pad)}</h:span></h:li>`,
          )
          .join("\n        ")}
      </h:ul>`,
        )
        .join("\n      ")}
    </h:main>`,
)}
${paginas.map(({ pad }) => `  <url><loc>${url(pad)}</loc></url>`).join("\n")}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
