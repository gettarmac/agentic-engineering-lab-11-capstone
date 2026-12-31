import assert from "node:assert/strict";
import test from "node:test";

import { formatPence, rentDuePence } from "../lib/rent.js";

test("works out the rent owed in pence", () => {
  assert.equal(rentDuePence({ rentPence: 4800, paidPence: 2400 }), 2400);
  assert.equal(rentDuePence({ rentPence: 4800, paidPence: 5000 }), 0);
});

test("formats pence as pounds", () => {
  assert.equal(formatPence(4805), "£48.05");
  assert.equal(formatPence(0), "£0.00");
});
