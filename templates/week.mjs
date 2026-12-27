// The 168 hours of a week, Monday first. The shop is open 10:00 to 20:00, Monday to Saturday.
const OPENS = 10;
const SHUTS = 20;

// `rank` is the order in which shut hours light up: each day from closing time, then the early hours.
export const week = Array.from({ length: 168 }, (_, i) => {
  const day = Math.floor(i / 24);
  const hour = i % 24;
  const open = day < 6 && hour >= OPENS && hour < SHUTS;
  return open ? { open } : { open, rank: day * 14 + ((hour - SHUTS + 24) % 24) };
});
