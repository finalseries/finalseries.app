/** One part of a name: what is shown, and the letters that find it (a word, or a character's pinyin). */
export type Token = { text: string; keys: string };

/** `"Visual Studio"` becomes words; `"记事本|ji shi ben"` becomes characters with their readings. */
export function tokens(source: string): Token[] {
  const [name, readings] = source.split("|");
  if (!readings) {
    return name.split(" ").map((text) => ({ text, keys: text.toLowerCase() }));
  }
  const keys = readings.split(" ");
  return [...name].map((text, i) => ({ text, keys: keys[i] ?? text.toLowerCase() }));
}

export const isCjk = (text: string) => /[\u3400-\u9fff]/.test(text);

/**
 * How many letters of each token the query uses, or null when it does not match. A query runs through consecutive
 * tokens and may take a whole reading or only its start, so `jsb`, `jishi` and `记事` all find 记事本.
 */
export function match(parts: Token[], query: string): number[] | null {
  const q = query.toLowerCase().replace(/\s+/g, "");
  if (!q) return null;

  const walk = (at: number, rest: string): number[] | null => {
    if (!rest) return [];
    const part = parts[at];
    if (!part) return null;
    if (isCjk(part.text) && rest.startsWith(part.text)) {
      const tail = walk(at + 1, rest.slice(part.text.length));
      if (tail) return [part.text.length, ...tail];
    }
    for (let n = Math.min(rest.length, part.keys.length); n > 0; n--) {
      if (!part.keys.startsWith(rest.slice(0, n))) continue;
      const tail = walk(at + 1, rest.slice(n));
      if (tail) return [n, ...tail];
    }
    return null;
  };

  for (let start = 0; start < parts.length; start++) {
    const used = walk(start, q);
    if (used) return [...Array<number>(start).fill(0), ...used];
  }
  return null;
}
