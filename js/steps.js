// Guide pages: one part on screen at a time. The address keeps the part, so links and the Back button work.
const parts = [...document.querySelectorAll(".st-part")];
const list = document.querySelector(".st-side ol");
const links = [...list.querySelectorAll("a")];
const related = document.querySelector(".kp-related");

function show(moved) {
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  const at = Math.max(0, parts.indexOf(target?.closest(".st-part")));
  const title = parts[at].querySelector("h1, h2");
  parts.forEach((part, i) => (part.hidden = i !== at));
  links.forEach((a, i) => {
    a.classList.toggle("is-done", i + 1 < at);
    if (i + 1 === at) a.setAttribute("aria-current", "step");
    else a.removeAttribute("aria-current");
  });
  if (related) related.hidden = at < parts.length - 1;
  const now = links[at - 1]?.parentElement;
  // Only the phone version of the list scrolls sideways.
  list.scrollLeft = now ? now.offsetLeft - list.clientWidth / 2 : 0;
  if (!moved && !target) return;
  if (moved) {
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
  }
  if (target && target !== title && target !== parts[at]) target.scrollIntoView();
  else scrollTo(0, 0);
}
addEventListener("hashchange", () => show(true));
show(false);
