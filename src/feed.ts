import type { APIContext } from "astro";
import { laden, statussen } from "./laden";
import { notitiesIn } from "./notities";
import { pagina, stijlblad, x } from "./xmlpagina";

type Lade = (typeof laden)[number];

/**
 * Een Atom-feed van één lade, of van de hele kast. Feedlezers gebruiken de gewone Atom-elementen.
 * Een browser toont alleen het XHTML-blok (`h:`) bovenin, zie xmlpagina.ts.
 */
export async function feed({ site }: APIContext, lade?: Lade) {
  const url = (pad: string) => new URL(pad, site).href;
  const bron = lade ? [lade] : laden;
  const notities = (await Promise.all(bron.map(({ map }) => notitiesIn(map))))
    .flat()
    .sort((a, b) => b.data.posted!.getTime() - a.data.posted!.getTime());

  const titel = lade ? `Groveld: ${lade.label}` : "Groveld";
  const kop = lade ? `Volg ${lade.label}` : "Volg de kast";
  const adres = url(lade ? `/${lade.map}/feed.xml` : "/feed.xml");
  const nieuwste = notities[0]?.data.posted ?? new Date(0);
  const datum = (d: Date) =>
    d.toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const feeds = [
    { href: "/feed.xml", label: "Alles", actief: !lade },
    ...laden.map((l) => ({ href: `/${l.map}/feed.xml`, label: l.label, actief: l === lade })),
  ];

  const xml = `<?xml version="1.0" encoding="utf-8"?>
${stijlblad}
<feed xmlns="http://www.w3.org/2005/Atom" xmlns:h="http://www.w3.org/1999/xhtml" xml:lang="nl">
  <title>${x(titel)}</title>
  <subtitle>Dingen die Martin Groeneveld heeft uitgezocht.</subtitle>
  <id>${adres}</id>
  <link rel="self" type="application/atom+xml" href="${adres}"/>
  <link rel="alternate" type="text/html" href="${url(lade ? `/${lade.map}/` : "/")}"/>
  <updated>${nieuwste.toISOString()}</updated>
  <author><name>Martin Groeneveld</name></author>
${pagina(`${titel} | feed`, `    <h:main>
      <h:h1>${x(kop)}</h:h1>
      <h:p class="uitleg">Dit is een feed. Zet het adres in een feedlezer, dan zie je daar vanzelf als er een nieuwe notitie bij komt.</h:p>
      <h:p class="adres">${adres}</h:p>
      <h:nav class="feeds" aria-label="Feeds">
        ${feeds.map((f) => `<h:a href="${f.href}"${f.actief ? ' aria-current="page"' : ""}>${x(f.label)}</h:a>`).join("\n        ")}
      </h:nav>
      <h:h2>${notities.length} ${notities.length === 1 ? "notitie" : "notities"}</h:h2>
      <h:ul>
        ${notities
          .map(({ id, data }) => {
            const uitleg = data.description && data.description !== data.title ? data.description : "";
            return `<h:li>
          <h:a href="/${id}/" lang="${data.taal}">${x(data.title)}</h:a>
          ${uitleg && `<h:p lang="${data.taal}">${x(uitleg)}</h:p>`}
          <h:div class="meta">${data.status ? `<h:span class="tape ${data.status}">${statussen[data.status].label}</h:span>` : ""}<h:time datetime="${data.posted!.toISOString().slice(0, 10)}">${datum(data.posted!)}</h:time></h:div>
        </h:li>`;
          })
          .join("\n        ")}
      </h:ul>
    </h:main>`)}
${notities
  .map(
    ({ id, data }) => `  <entry xml:lang="${data.taal}">
    <title>${x(data.title)}</title>
    <id>${url(`/${id}/`)}</id>
    <link rel="alternate" type="text/html" href="${url(`/${id}/`)}"/>
    <published>${data.posted!.toISOString()}</published>
    <updated>${data.posted!.toISOString()}</updated>
    <summary>${x(data.description ?? data.title)}</summary>
${data.tags.map((tag) => `    <category term="${x(tag)}"/>\n`).join("")}  </entry>`,
  )
  .join("\n")}
</feed>
`;
  // application/xml en niet atom+xml: anders downloaden sommige browsers de feed in plaats van hem te tonen.
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
