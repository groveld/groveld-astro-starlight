import type { APIRoute } from "astro";
import { laden, statussen } from "../laden";
import { notitiesIn } from "../notities";

/** Overzicht van alle notities voor taalmodellen, zie https://llmstxt.org. */
export const GET: APIRoute = async ({ site }) => {
  const delen = await Promise.all(
    laden.map(async ({ map, label }) => {
      const regels = (await notitiesIn(map)).map(({ id, data }) => {
        const uitleg = [
          data.description,
          `Uitgezocht op ${data.posted!.toISOString().slice(0, 10)}.`,
          data.status && statussen[data.status].uitleg,
        ];
        return `- [${data.title}](${new URL(`/${id}/`, site)}): ${uitleg.filter(Boolean).join(" ")}`;
      });
      return `## ${label}\n\n${regels.join("\n")}\n`;
    }),
  );
  return new Response(`# Groveld

> De kast van Martin Groeneveld, vol dingen die hij een keer heeft uitgezocht.

${delen.join("\n")}`);
};
