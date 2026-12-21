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
    // Vercel sets the 404 itself, so there the app's own status for this page still says 200.
    const isNotFound = String(attributes["next.route"]).startsWith("/_not-found");
    log.info("request.finished", {
      route,
      status: isNotFound ? 404 : Number(attributes["http.status_code"]),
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
