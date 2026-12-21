import {
  AlwaysOnSampler,
  NodeTracerProvider,
  type ReadableSpan,
  type SpanProcessor,
} from "@opentelemetry/sdk-trace-node";
import { log } from "./lib/log";

// Next.js times every request it handles. When one ends, log its route, status and duration.
const requestLogger: SpanProcessor = {
  onStart() {},
  onEnd({ attributes, duration: [seconds, nanoseconds] }: ReadableSpan) {
    if (attributes["next.span_type"] !== "BaseServer.handleRequest") return;
    if (attributes["next.bubble"]) return; // the proxy.ts step itself, not the real response
    const route = String(attributes["http.target"]).split("?")[0];
    if (route.startsWith("/_next/")) return; // same exclusion as proxy.ts
    // On Vercel, a missing page still says 200 here and a missing file has no status at all.
    const isNotFound = String(attributes["next.route"]).startsWith("/_not-found");
    log.info("request.finished", {
      route,
      status: isNotFound ? 404 : Number(attributes["http.status_code"] ?? 404),
      ms: Math.round(seconds * 1000 + nanoseconds / 1e6),
    });
  },
  forceFlush: async () => {},
  shutdown: async () => {},
};

new NodeTracerProvider({
  sampler: new AlwaysOnSampler(),
  spanProcessors: [requestLogger],
}).register();
