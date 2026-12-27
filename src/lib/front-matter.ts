// `key: value` lines between --- fences. Values are JSON where they parse, plain text otherwise.
export function frontMatter(source: string) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(source);
  const data: Record<string, unknown> = {};
  if (!match) return { data, body: source };
  for (const line of match[1].split(/\r?\n/)) {
    const at = line.indexOf(":");
    if (at < 1) continue;
    const value = line.slice(at + 1).trim();
    try {
      data[line.slice(0, at).trim()] = JSON.parse(value);
    } catch {
      data[line.slice(0, at).trim()] = value;
    }
  }
  return { data, body: match[2] };
}
