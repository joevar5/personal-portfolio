// The Workbench index: search, and the picture beside the list.
const lines = [...document.querySelectorAll(".index-cols li")];
const topics = [...document.querySelectorAll(".index-cols section")];
const search = document.querySelector(".search");
const box = document.querySelector(".index-peek");

// The box shows the line you point at or tab to.
function peek(line) {
  const copy = line.querySelector("a").cloneNode(true);
  copy.tabIndex = -1;
  box.style.cssText = line.closest("section").style.cssText;
  box.replaceChildren(copy);
  for (const other of lines) other.classList.toggle("on", other === line);
}
for (const line of lines) for (const name of ["mouseenter", "focusin"]) line.addEventListener(name, () => peek(line));

function sift() {
  const words = search.value.trim().toLowerCase();
  let found = 0;
  for (const topic of topics) {
    const about = topic.querySelector("h2").textContent;
    for (const line of topic.querySelectorAll("li")) {
      line.hidden = !`${about} ${line.textContent}`.toLowerCase().includes(words);
      if (!line.hidden) found++;
    }
    topic.hidden = !topic.querySelector("li:not([hidden])");
  }
  document.querySelector("[role=status]").textContent = words && `${found} found`;
  document.querySelector(".bench-none").hidden = found > 0;
  box.hidden = found === 0;
  // Never show a guide that the search has hidden.
  const shown = lines.filter((line) => !line.hidden);
  if (shown.length) peek(shown.find((line) => line.classList.contains("on")) ?? shown[0]);
}
search.addEventListener("input", sift);
// The browser can bring back an old search when you return to this page. This also runs on the first visit.
addEventListener("pageshow", sift);
