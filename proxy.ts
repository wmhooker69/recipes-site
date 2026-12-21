import { NextResponse, type NextRequest } from "next/server";
import { log } from "./lib/log";

// Next.js middleware (called "proxy" since Next.js 16). It runs before every route, so it
// logs arrivals. It can't see the final status; instrumentation.node.ts logs the finish.
export function proxy(request: NextRequest) {
  log.info("request.started", { route: request.nextUrl.pathname });
  return NextResponse.next();
}

// Every route except Next.js's own files (scripts, styles, images).
export const config = { matcher: "/((?!_next/).*)" };
