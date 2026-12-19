import type { Loader } from "astro/loaders";
import { connect } from "../../db/connect.mjs";

// Loads recipes from Neon when the site builds (or the dev server starts).
// If the database can't be reached, the build fails instead of publishing an empty site.
export function recipesLoader(): Loader {
  return {
    name: "neon-recipes",
    load: async ({ store, parseData, renderMarkdown, generateDigest, logger }) => {
      const client = await connect(import.meta.env.DATABASE_URL ?? process.env.DATABASE_URL);
      let rows;
      try {
        ({ rows } = await client.query(`
          SELECT slug, title, published_on::text AS date, total_time_minutes AS "totalTime",
                 servings, cuisine, description, notes,
                 ARRAY(SELECT text FROM recipe_ingredients WHERE recipe_id = r.id ORDER BY position) AS ingredients,
                 ARRAY(SELECT text FROM recipe_steps WHERE recipe_id = r.id ORDER BY position) AS steps
          FROM recipes r
          ORDER BY slug`));
      } finally {
        await client.end();
      }
      if (rows.length === 0) throw new Error("No recipes found in the database.");

      store.clear();
      for (const { slug, notes, ingredients, steps, ...fields } of rows) {
        const body = [
          notes,
          ingredients.length && `## Ingredients\n\n${ingredients.map((t: string) => `- ${t}`).join("\n")}`,
          steps.length && `## Steps\n\n${steps.map((t: string, i: number) => `${i + 1}. ${t}`).join("\n")}`,
        ]
          .filter(Boolean)
          .join("\n\n");

        store.set({
          id: slug,
          data: await parseData({ id: slug, data: fields }),
          body,
          rendered: await renderMarkdown(body),
          digest: generateDigest({ ...fields, body }),
        });
      }
      logger.info(`Loaded ${rows.length} recipes from Neon`);
    },
  };
}
