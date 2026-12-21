// Last line of defence for logs. Still log a reference (an ID, an event, a status), never a secret.

export type Detail = string | number | boolean | null | undefined;

const SECRET_NAMES = /pass|pwd|secret|token|auth|cookie|session|api.?key|card|cvv|email|body/i;

const SECRET_TEXT: [RegExp, string][] = [
  [/:\/\/[^\s/]*@/g, "://[credentials]@"], // user:password@ in a URL
  [/\b(bearer|basic)\s+[^\s"',]+/gi, "$1 [token]"],
  [/\b([\w-]*(?:password|passwd|pwd|secret|token|api_?key))(["']?\s*[=:]\s*["']?)[^\s"'&,;]+/gi, "$1$2[redacted]"],
  [/[\w.+-]+(?:%2B[\w.+-]+)*(?:@|%40)[\w-]+(?:\.[\w-]+)+/gi, "[email]"],
  [/\beyJ[\w-]+\.[\w-]+(?:\.[\w-]*)?/g, "[token]"], // JWT
  [/\b\d(?:(?:[ -]|%20)?\d){12,18}\b/g, "[number]"], // 13-19 digits, like a card number
  [/\b(?=[\w-]*\d)(?=[\w-]*[a-z])[\w-]{32,}/gi, "[token]"], // long random-looking text
];

export function redact(name: string, value: Detail): Detail {
  if (SECRET_NAMES.test(name)) return "[redacted]";
  if (typeof value === "string") {
    return SECRET_TEXT.reduce((text, [pattern, label]) => text.replace(pattern, label), value);
  }
  // Objects could be a whole request body or a database row, so never print them.
  if (typeof value === "object" && value !== null) return "[object omitted]";
  return value;
}
