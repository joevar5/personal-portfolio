# Notes for coding agents

A plain HTML, CSS and JavaScript site. No framework, and `marked` is the only package. Don't add others without asking.

- Text and details live in `content/`, HTML in `templates/`, and `scripts/build.mjs` writes `dist/`. Never edit `dist/` by hand.
- `html` in `templates/html.mjs` escapes every value. Use `raw` only for HTML that is already safe.
- GSAP is a file in `js/vendor/`, used only on the home page.
- Pages must stay readable without JavaScript and with reduced motion.
- Keep the layout and animations as they are unless Joel asks for a change.
- Don't invent facts about Joel.
- Run `npm test` after a change. It builds the site and checks every link.
