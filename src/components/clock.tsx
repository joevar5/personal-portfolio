"use client";

import { useEffect, useState } from "react";

export function Clock() {
  const [text, setText] = useState("Running 168 hours a week");

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const time = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
      setText(`${time} where you are. This site is up.`);
    };
    tick();
    const timer = setInterval(tick, 30_000);
    return () => clearInterval(timer);
  }, []);

  return <span>{text}</span>;
}
