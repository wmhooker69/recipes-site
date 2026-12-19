import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection, type CollectionEntry } from "astro:content";
import sharp from "sharp";

// One 1200×630 link-preview image per recipe, served at /og/<recipe id>.png.

export const getStaticPaths = (async () => {
  const recipes = await getCollection("recipes");
  return recipes.map((entry) => ({
    params: { slug: entry.id },
    props: { entry },
  }));
}) satisfies GetStaticPaths;

const WIDTH = 1200;
const HEIGHT = 630;
const FONT = "'Helvetica Neue', Helvetica, Arial, sans-serif";

const escapeXml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Greedy word wrap by approximate character count (SVG has no text wrapping).
function wrap(text: string, maxChars: number, maxLines: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    lines.length = maxLines;
    lines[maxLines - 1] = lines[maxLines - 1].replace(/\s*\S*$/, "…");
  }
  return lines;
}

function renderSvg({ title, totalTime, servings, cuisine }: CollectionEntry<"recipes">["data"]) {
  const titleLines = wrap(title, 22, 3);
  const titleSize = 84;
  const lineHeight = 96;
  const titleTop = 250;
  const cuisineLabel = cuisine.charAt(0).toUpperCase() + cuisine.slice(1);
  const chips = [`${totalTime} min`, `Serves ${servings}`, cuisineLabel];

  let x = 96;
  const chipY = titleTop + (titleLines.length - 1) * lineHeight + 70;
  const chipSvg = chips
    .map((label) => {
      const w = label.length * 17 + 48;
      const svg = `
        <rect x="${x}" y="${chipY}" width="${w}" height="52" rx="26" fill="#f3ebe2"/>
        <text x="${x + w / 2}" y="${chipY + 35}" text-anchor="middle" font-family="${FONT}" font-size="28" fill="#5a4d44">${escapeXml(label)}</text>`;
      x += w + 16;
      return svg;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <rect width="100%" height="100%" fill="#faf7f2"/>
  <rect x="0" y="0" width="24" height="${HEIGHT}" fill="#b4451f"/>
  <text x="96" y="130" font-family="${FONT}" font-size="44" font-weight="700" fill="#b4451f">Full Plate</text>
  ${titleLines
    .map(
      (line, i) =>
        `<text x="96" y="${titleTop + i * lineHeight}" font-family="${FONT}" font-size="${titleSize}" font-weight="700" fill="#2b2420">${escapeXml(line)}</text>`,
    )
    .join("\n  ")}
  ${chipSvg}
  <text x="96" y="${HEIGHT - 60}" font-family="${FONT}" font-size="30" fill="#8a7d73">Real dinners in 30 minutes or less.</text>
</svg>`;
}

export const GET: APIRoute = async ({ props }) => {
  const { entry } = props as { entry: CollectionEntry<"recipes"> };
  const png = await sharp(Buffer.from(renderSvg(entry.data))).png().toBuffer();
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
};
