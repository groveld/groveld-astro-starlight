import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { docsLoader } from "@astrojs/starlight/loaders";
import { docsSchema } from "@astrojs/starlight/schema";

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        /** Datum waarop je het hebt uitgezocht. */
        posted: z.coerce.date().optional(),
        status: z
          .enum(["actueel", "ruw", "nakijken", "verouderd", "herinnering"])
          .optional(),
        taal: z.enum(["nl", "en"]).default("nl"),
        tags: z.array(z.string()).default([]),
      }),
    }),
  }),
};
