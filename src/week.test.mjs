import assert from "node:assert/strict";
import { test } from "node:test";
import { week } from "./week.ts";

test("60 open hours, 108 shut hours with ranks 0 to 107", () => {
  const ranks = week.filter((h) => !h.open).map((h) => h.rank).sort((a, b) => a - b);
  assert.equal(week.length - ranks.length, 60);
  assert.deepEqual(ranks, Array.from({ length: 108 }, (_, i) => i));
});
