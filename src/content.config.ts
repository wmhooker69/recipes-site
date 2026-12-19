import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { recipesLoader } from "./lib/recipesLoader";

const recipes = defineCollection({
  loader: recipesLoader(),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    totalTime: z.number().int().positive().max(30), // minutes
    servings: z.number().int().positive(),
    cuisine: z.enum([
      "italian",
      "mexican",
      "asian",
      "american",
      "mediterranean",
      "indian",
    ]),
    description: z.string().max(200),
  }),
});

const events = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/events" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    venue: z.string(),
    genre: z.enum([
      "jazz",
      "folk",
      "rock",
      "electronic",
      "comedy",
      "classical",
      "hip-hop",
      "country",
    ]),
    ticketPrice: z.number().nonnegative(), // USD
  }),
});

export const collections = { recipes, events };
