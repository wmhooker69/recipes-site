import pino from "pino";
import { redact, type Detail } from "./redact";

// One JSON line per call: { level, time, event, details }.
//   log.info("page.rendered", { path: "/" });
// LOG_LEVEL sets the lowest level that is printed. Details are plain values only, and
// redact() hides anything that looks like a secret.

const LEVELS = ["debug", "info", "warn", "error"] as const;
type Level = (typeof LEVELS)[number];
type Details = Record<string, Detail>;

const requested = process.env.LOG_LEVEL?.trim().toLowerCase();
const isValid = LEVELS.includes(requested as Level);

const logger = pino({
  level: isValid ? requested : "info",
  base: undefined, // leave out pid and hostname
  timestamp: pino.stdTimeFunctions.isoTime,
  formatters: { level: (label) => ({ level: label }) },
});

function write(level: Level, event: string, details: Details = {}) {
  if (!logger.isLevelEnabled(level)) return;
  const safe = Object.fromEntries(
    Object.entries(details).map(([name, value]) => [name, redact(name, value)]),
  );
  logger[level]({ event, details: safe });
}

export const log = {
  debug: (event: string, details?: Details) => write("debug", event, details),
  info: (event: string, details?: Details) => write("info", event, details),
  warn: (event: string, details?: Details) => write("warn", event, details),
  error: (event: string, details?: Details) => write("error", event, details),
};

if (requested && !isValid) {
  log.warn("log.invalid_level", { using: "info", allowed: LEVELS.join(", ") });
}
