// Guide, project and post pages: the contents list that follows your reading, and the Copy buttons.
function contentsList() {
  const toc = document.querySelector(".kp-toc");
  if (!toc)
    return;
  const rail = toc.parentElement;
  const find = (s) => rail.querySelector(s);
  const body = rail.parentElement.querySelector(".kit-body");
  const heads = body.querySelectorAll("h2");
  const links = toc.querySelectorAll("a");
  const summary = find("summary");
  const nav = find("nav");
  const bar = find(".kp-bar");
  const wide = matchMedia("(min-width: 980px)");
  const label = find(".kp-toc-label").textContent;
  let floating = false;
  let current = -1;

  function update() {
    // A heading counts as read once it is in the top third of the window.
    const line = innerHeight * 0.3;
    let now = -1;
    heads.forEach((h, i) => {
      if (h.getBoundingClientRect().top <= line)
        now = i;
    });
    const box = body.getBoundingClientRect();
    const read = Math.min(1, Math.max(0, (line - box.top) / box.height));
    const float = !wide.matches && rail.getBoundingClientRect().bottom < 88;
    if (float !== floating) {
      floating = float;
      // Holds the list's place so the page does not jump when it leaves.
      rail.style.minHeight = float ? `${rail.offsetHeight}px` : "";
      toc.classList.toggle("is-floating", float);
      toc.open = !float;
    }
    if (wide.matches)
      toc.open = true;
    summary.tabIndex = wide.matches ? -1 : 0;
    toc.classList.toggle("is-reading", now >= 0);
    toc.classList.toggle("is-away", float && box.bottom < innerHeight * 0.5);
    bar.classList.toggle("is-on", now >= 0 && read < 1);
    for (const el of [toc, bar])
      el.style.setProperty("--read", String(read));

    const shown = Math.max(now, 0);
    links.forEach((a, i) => {
      a.classList.toggle("is-done", i < now);
      if (i === now)
        a.setAttribute("aria-current", "location");
      else
        a.removeAttribute("aria-current");
    });
    const link = links[shown];
    find(".kp-toc-door > span").textContent = String(shown + 1);
    find(".kp-toc-now").textContent = link.querySelector(".kp-toc-t").textContent;
    find(".kp-toc-label").textContent = float ? `Part ${shown + 1} of ${links.length}` : label;
    if (!toc.open)
      return;
    const item = link.parentElement;
    toc.style.setProperty("--at", `${item.offsetTop}px`);
    toc.style.setProperty("--tall", `${link.offsetHeight}px`);
    // Keeps the current link in view in a long list, without moving the page.
    if (now !== current) {
      current = now;
      const a = link.getBoundingClientRect();
      const n = nav.getBoundingClientRect();
      if (a.top < n.top)
        nav.scrollTop -= n.top - a.top;
      else if (a.bottom > n.bottom)
        nav.scrollTop += a.bottom - n.bottom;
    }
  }

  function close(event) {
    // A tap on the dimmed backdrop lands on the <details> itself.
    const hit = event.target === toc || event.target.closest("a");
    if (floating && hit)
      toc.open = false;
  }
  function escape(event) {
    if (event.key !== "Escape" || !floating || !toc.open)
      return;
    toc.open = false;
    summary.focus();
  }

  toc.classList.add("is-live");
  update();
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  addEventListener("keydown", escape);
  toc.addEventListener("toggle", update);
  toc.addEventListener("click", close);
}
contentsList();

// Adds a Copy button to every code block.
document.querySelectorAll(".kit-body pre").forEach((pre) => {
  const box = document.createElement("div");
  box.className = "code";
  pre.replaceWith(box);
  const button = document.createElement("button");
  button.type = "button";
  button.className = "copy";
  button.textContent = "Copy";
  button.setAttribute("aria-live", "polite");
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(pre.textContent ?? "");
      button.textContent = "Copied";
      button.classList.add("is-done");
    }
    catch {
      button.textContent = "Select and copy";
    }
    setTimeout(() => {
      button.textContent = "Copy";
      button.classList.remove("is-done");
    }, 2000);
  };
  pre.tabIndex = 0;
  box.append(button, pre);
});
