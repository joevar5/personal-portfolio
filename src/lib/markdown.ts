import { Marked } from "marked";

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const slug = (s: string) => s.toLowerCase().replace(/&[a-z]+;/g, "").replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");

const marked = new Marked({
  renderer: {
    // Raw HTML in a content file is shown as text, never run.
    html: ({ text }) => escape(text),
    heading({ tokens, depth }) {
      const inner = this.parser.parseInline(tokens);
      return `<h${depth} id="${slug(inner.replace(/<[^>]+>/g, ""))}">${inner}</h${depth}>\n`;
    },
    link({ href, tokens }) {
      const inner = this.parser.parseInline(tokens);
      return /^(https?:\/\/|\/|#|mailto:)/i.test(href) ? `<a href="${escape(href)}">${inner}</a>` : inner;
    },
    image: ({ href, text }) => (/^(https:\/\/|\/)/i.test(href) ? `<img src="${escape(href)}" alt="${escape(text)}" loading="lazy">` : escape(text)),
  },
});

export const render = (markdown: string) => marked.parse(markdown) as string;
