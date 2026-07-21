import assert from "node:assert/strict";
import {
  collapseToRanges,
  computeOverlaps,
  formatHourRange,
  slotKey,
} from "../src/lib/slots";

const names = { a: "Tanveer", b: "Zeitz", c: "You" };

const overlaps = computeOverlaps(names, [
  { participant_id: "a", slot_date: "2026-07-22", slot_hour: 18 },
  { participant_id: "b", slot_date: "2026-07-22", slot_hour: 18 },
  { participant_id: "c", slot_date: "2026-07-22", slot_hour: 18 },
  { participant_id: "a", slot_date: "2026-07-22", slot_hour: 19 },
  { participant_id: "b", slot_date: "2026-07-22", slot_hour: 19 },
]);

assert.equal(slotKey("2026-07-22", 18), "2026-07-22|18");
assert.equal(overlaps[0]?.count, 3);
assert.deepEqual(overlaps[0]?.names, ["Tanveer", "You", "Zeitz"]);
assert.equal(overlaps[1]?.count, 2);

const solo = computeOverlaps(
  { p: "Patrick" },
  [
    { participant_id: "p", slot_date: "2026-07-25", slot_hour: 12 },
    { participant_id: "p", slot_date: "2026-07-25", slot_hour: 13 },
    { participant_id: "p", slot_date: "2026-07-25", slot_hour: 14 },
    { participant_id: "p", slot_date: "2026-07-25", slot_hour: 15 },
    { participant_id: "p", slot_date: "2026-07-25", slot_hour: 16 },
    { participant_id: "p", slot_date: "2026-07-25", slot_hour: 17 },
    { participant_id: "p", slot_date: "2026-07-25", slot_hour: 18 },
  ],
);

const ranges = collapseToRanges(solo);
assert.equal(ranges.length, 1);
assert.equal(ranges[0]?.start_hour, 12);
assert.equal(ranges[0]?.end_hour, 19);
assert.equal(formatHourRange(12, 19), "12pm–7pm");

console.log("slots.test.ts: Let's Meet Up — all good");
