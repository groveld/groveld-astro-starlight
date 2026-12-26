import { laden } from "./laden";
import stijl from "./styles/xml.css?url";
import { voetlinks, voettekst } from "./voet";

export const x = (tekst: string) =>
  tekst.replace(/[&<>"]/g, (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[t]!);

/** Koppelt XML aan xml.css. Bewust zonder XSLT: browsers stoppen daarmee. */
export const stijlblad = `<?xml-stylesheet href="${x(stijl)}" type="text/css"?>`;

/**
 * Het XHTML-blok dat een browser toont bij een feed of de sitemap, met de kop en voet van de site.
 * Zet het direct in het hoofdelement en koppel daar `h:` aan http://www.w3.org/1999/xhtml.
 */
export const pagina = (titel: string, main: string) => `  <h:div class="pagina" lang="nl">
    <h:title>${x(titel)}</h:title>
    <h:meta name="viewport" content="width=device-width, initial-scale=1"/>
    <h:header>
      <h:a class="merk" href="/"><h:img src="/favicon.svg" alt="" width="36" height="36"/>Groveld</h:a>
      <h:nav aria-label="Onderwerpen">
        ${laden.map((l) => `<h:a href="/${l.map}/">${x(l.label)}</h:a>`).join("\n        ")}
        <h:a href="/contact/">Contact</h:a>
      </h:nav>
    </h:header>
${main}
    <h:footer>
      <h:a class="merk" href="/"><h:img src="/favicon.svg" alt="" width="36" height="36"/>Groveld</h:a>
      <h:nav aria-label="Over deze site">
        ${voetlinks.map((l) => `<h:a href="${l.href}">${x(l.label)}</h:a>`).join("\n        ")}
      </h:nav>
      <h:span>${x(voettekst)}</h:span>
    </h:footer>
  </h:div>`;
