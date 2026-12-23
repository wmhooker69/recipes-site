import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Load the embedding model's packages from node_modules at run time instead of bundling them:
  // the model runtime ships native files, which the bundler can't pack.
  serverExternalPackages: ["@huggingface/transformers", "onnxruntime-node"],

  // The model runtime picks its native files by computer type at start-up, so Next.js can't
  // see them. Ship the Linux x64 ones (what Vercel runs) with the search route.
  outputFileTracingIncludes: {
    "/api/search": ["./node_modules/onnxruntime-node/bin/napi-v3/linux/x64/**"],
  },
};

export default nextConfig;
