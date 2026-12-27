"use client";

import { useEffect } from "react";

// Adds a Copy button to every code block in the article above it.
export function CopyButtons() {
  useEffect(() => {
    const added = Array.from(document.querySelectorAll<HTMLPreElement>(".kit-body pre")).map((pre) => {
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
        } catch {
          button.textContent = "Select and copy";
        }
        setTimeout(() => {
          button.textContent = "Copy";
          button.classList.remove("is-done");
        }, 2000);
      };
      pre.tabIndex = 0;
      box.append(button, pre);
      return { box, pre };
    });
    return () => added.forEach(({ box, pre }) => box.replaceWith(pre));
  }, []);
  return null;
}
