"use client";

import { useEffect, useState } from "react";

export function Clock() {
  const [text, setText] = useState("Lights on, 168 hours a week");

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const time = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
      const shut = now.getHours() < 10 || now.getHours() >= 20 || now.getDay() === 0;
      setText(
        shut
          ? `${time} where you are. Most shops are shut. This one is open.`
          : `${time} where you are. Shops are open, and so is this.`,
      );
    };
    tick();
    const timer = setInterval(tick, 30_000);
    return () => clearInterval(timer);
  }, []);

  return <span>{text}</span>;
}
