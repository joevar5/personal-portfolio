// html`<p>${text}</p>` makes HTML. Values are escaped, except HTML made the same way; lists are joined; false and null print nothing.
class Html {
  constructor(value) { this.value = value; }
  toString() { return this.value; }
}

export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const show = (v) => {
  if (v instanceof Html) return v.value;
  if (Array.isArray(v)) return v.map(show).join("");
  return v === false || v === null || v === undefined ? "" : esc(v);
};

export const html = (strings, ...values) => new Html(strings.reduce((out, s, i) => out + show(values[i - 1]) + s));

// For HTML that is already safe, such as rendered Markdown.
export const raw = (s) => new Html(s);

export const pad = (n) => String(n).padStart(2, "0");
