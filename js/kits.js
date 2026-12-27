// The guides page: filter by topic and search.
const chips = document.querySelectorAll(".chips button");
const search = document.querySelector(".search");
const cards = document.querySelectorAll(".kit-grid > li");
let topic = "All";

function filter() {
  const words = search.value.trim().toLowerCase();
  let found = 0;
  cards.forEach((card) => {
    const text = `${card.dataset.topic} ${card.textContent}`.toLowerCase();
    card.hidden = !((topic === "All" || card.dataset.topic === topic) && text.includes(words));
    if (!card.hidden) found++;
  });
  document.querySelector(".sr-only[role=status]").textContent = `${found} guides`;
  document.querySelector(".kit-none").hidden = found > 0;
}

chips.forEach((chip) =>
  chip.addEventListener("click", () => {
    topic = chip.textContent;
    chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
    filter();
  }),
);
search.addEventListener("input", filter);
// The browser can bring back an old search when you return to this page.
addEventListener("pageshow", filter);
