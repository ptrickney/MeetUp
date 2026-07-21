import assert from "node:assert/strict";
import { computeOverlaps, slotKey } from "../src/lib/slots";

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

console.log("slots.test.ts: Let's Meet Up — all good");
