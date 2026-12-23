import { env, pipeline, type FeatureExtractionPipeline } from "@huggingface/transformers";

// Turns text into 384 numbers with all-MiniLM-L6-v2: the same model, settings and full precision
// (fp32) that embedded the Trailhead chunks, so question and chunk vectors can be compared.
// The model (about 90 MB) downloads on first use. On Vercel only /tmp can be written to.
if (process.env.VERCEL) env.cacheDir = "/tmp/transformers-cache";

// pipeline() covers every task; this narrower type keeps TypeScript from giving up on it.
const loadPipeline = pipeline as (
  task: "feature-extraction",
  model: string,
  options: { dtype: "fp32" },
) => Promise<FeatureExtractionPipeline>;

let model: Promise<FeatureExtractionPipeline> | undefined;

export async function embed(text: string): Promise<number[]> {
  model ??= loadPipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2", { dtype: "fp32" });
  model.catch(() => (model = undefined)); // try again next time if the download failed
  const output = await (await model)(text, { pooling: "mean", normalize: true });
  return Array.from(output.data as Float32Array);
}
