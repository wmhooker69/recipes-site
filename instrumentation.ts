import type { Instrumentation } from "next";
import { log } from "./lib/log";

// Next.js calls this once when the server starts.
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") await import("./instrumentation.node");
}

// Next.js calls this whenever a request fails with an error.
export const onRequestError: Instrumentation.onRequestError = (error, request) => {
  log.error("request.failed", {
    route: request.path.split("?")[0], // query strings can hold private data
    message: error instanceof Error ? error.message || error.name : String(error),
  });
};
