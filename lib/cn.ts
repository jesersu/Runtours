/** Minimal class joiner — no dependency needed for the class shapes used here. */
export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}
