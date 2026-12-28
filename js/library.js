// The library page: search, arrows along each shelf, and cards that fix themselves.
const cards = [...document.querySelectorAll(".fixes > li")];
const shelves = [...document.querySelectorAll(".shelf")];
const search = document.querySelector(".search");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

function sift() {
  const words = search.value.trim().toLowerCase();
  let found = 0;
  for (const shelf of shelves) {
    const about = shelf.querySelector("header").textContent;
    for (const card of shelf.querySelectorAll(".fixes > li")) {
      const link = card.querySelector("a").getAttribute("aria-label");
      card.hidden = !`${about} ${link} ${card.textContent}`.toLowerCase().includes(words);
      if (!card.hidden) found++;
    }
    shelf.hidden = !shelf.querySelector(".fixes > li:not([hidden])");
  }
  document.querySelector(".sr-only[role=status]").textContent = words && `${found} found`;
  document.querySelector(".bench-none").hidden = found > 0;
}
search.addEventListener("input", sift);
// The browser can bring back an old search when you return to this page.
addEventListener("pageshow", sift);

// A topic whose shelf is hidden by a search clears the search first.
document.querySelectorAll(".topics a").forEach((a) =>
  a.addEventListener("click", () => {
    if (document.querySelector(a.hash).hidden) {
      search.value = "";
      sift();
    }
  }),
);

for (const shelf of shelves) {
  const row = shelf.querySelector(".fixes");
  const nudge = shelf.querySelector(".nudge");
  const [back, on] = nudge.children;
  const fit = () => {
    back.disabled = row.scrollLeft < 8;
    on.disabled = row.scrollLeft + row.clientWidth > row.scrollWidth - 8;
    nudge.hidden = back.disabled && on.disabled;
  };
  for (const [button, way] of [[back, -1], [on, 1]])
    button.addEventListener("click", () => row.scrollBy({ left: way * row.clientWidth * 0.8, behavior: still ? "auto" : "smooth" }));
  row.addEventListener("scroll", fit, { passive: true });
  new ResizeObserver(fit).observe(row);
}

// Each card waits on its problem, then fixes itself once when it comes into view.
if (!still) {
  const seen = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach(({ target }, i) => {
      seen.unobserve(target);
      setTimeout(() => target.classList.replace("wait", "go"), 1300 + i * 260);
    });
  }, { threshold: 0.45 });
  for (const card of cards.filter((c) => c.querySelector(".was"))) {
    const bits = [...card.querySelector(".tool-pic").children];
    bits.forEach((bit, i) => bit.style.setProperty("--d", `${350 + (i / bits.length) * 750}ms`));
    card.classList.add("wait");
    seen.observe(card);
  }
}
