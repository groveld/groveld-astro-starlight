import { getCollection } from "astro:content";

/** Alle notities in een lade, nieuwste eerst. */
export async function notitiesIn(map: string) {
  const notities = await getCollection(
    "docs",
    (n) => n.data.posted && !n.data.draft && n.filePath?.includes(`/docs/${map}/`),
  );
  return notities.sort((a, b) => b.data.posted!.getTime() - a.data.posted!.getTime());
}
