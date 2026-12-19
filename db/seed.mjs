// Copies src/content/recipes/*.md into the database. Safe to re-run: the markdown
// version replaces the matching database recipe.
import { readdir, readFile } from "node:fs/promises";
import { connect } from "./connect.mjs";

const dir = new URL("../src/content/recipes/", import.meta.url);

function parse(file, source) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) throw new Error(`${file}: missing frontmatter`);

  const data = {};
  for (const line of match[1].split(/\r?\n/).filter((l) => l.trim())) {
    const i = line.indexOf(":");
    data[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, "$1");
  }

  const ingredients = [];
  const steps = [];
  const notes = [];
  let section = "";
  for (const line of match[2].split(/\r?\n/).map((l) => l.trim()).filter(Boolean)) {
    if (line.startsWith("## ")) section = line.slice(3).toLowerCase();
    else if (section === "ingredients" && line.startsWith("- ")) ingredients.push(line.slice(2));
    else if (section === "steps" && /^\d+\. /.test(line)) steps.push(line.replace(/^\d+\. /, ""));
    else if (section === "") notes.push(line);
    else throw new Error(`${file}: unexpected line: ${line}`);
  }
  return { slug: file.replace(/\.md$/, ""), data, ingredients, steps, notes: notes.join("\n") || null };
}

const files = (await readdir(dir)).filter((f) => f.endsWith(".md")).sort();
const recipes = await Promise.all(
  files.map(async (f) => parse(f, await readFile(new URL(f, dir), "utf8"))),
);

const client = await connect(process.env.DATABASE_URL_UNPOOLED);
console.log(`Branch: ${process.env.NEON_BRANCH}`);

try {
  await client.query("BEGIN");
  for (const { slug, data, ingredients, steps, notes } of recipes) {
    const { rows } = await client.query(
      `INSERT INTO recipes
         (slug, title, published_on, total_time_minutes, servings, cuisine, description, notes)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       ON CONFLICT (slug) DO UPDATE SET
         title = EXCLUDED.title, published_on = EXCLUDED.published_on,
         total_time_minutes = EXCLUDED.total_time_minutes, servings = EXCLUDED.servings,
         cuisine = EXCLUDED.cuisine, description = EXCLUDED.description, notes = EXCLUDED.notes
       RETURNING id`,
      [slug, data.title, data.date, data.totalTime, data.servings, data.cuisine, data.description, notes],
    );
    for (const [table, items] of [["recipe_ingredients", ingredients], ["recipe_steps", steps]]) {
      await client.query(`DELETE FROM ${table} WHERE recipe_id = $1`, [rows[0].id]);
      await client.query(
        `INSERT INTO ${table} (recipe_id, position, text)
         SELECT $1, n, t FROM unnest($2::text[]) WITH ORDINALITY AS x (t, n)`,
        [rows[0].id, items],
      );
    }
    console.log(`${slug}: ${ingredients.length} ingredients, ${steps.length} steps`);
  }
  await client.query("COMMIT");
} catch (err) {
  await client.query("ROLLBACK");
  throw err;
} finally {
  await client.end();
}
