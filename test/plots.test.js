import assert from "node:assert/strict";
import test from "node:test";

import { handle, scratchData } from "./support.js";

test("shows a plot to its holder with the rent owed", async (t) => {
  scratchData(t);
  const result = await handle({ method: "GET", path: "/plots/101", memberId: 1 });
  assert.equal(result.status, 200);
  assert.equal(result.body.number, "14B");
  assert.equal(result.body.holder.name, "Margaret Okafor");
  assert.equal(result.body.rentDuePence, 2400);
});

test("hides a plot from anyone but its holder", async (t) => {
  scratchData(t);
  assert.equal((await handle({ method: "GET", path: "/plots/101", memberId: 2 })).status, 404);
  assert.equal((await handle({ method: "GET", path: "/plots/999", memberId: 1 })).status, 404);
});

test("lists the plots a member holds", async (t) => {
  scratchData(t);
  const result = await handle({ method: "GET", path: "/my/plots", memberId: 1 });
  assert.deepEqual(result.body.plots.map((plot) => plot.number), ["14B", "22A"]);
});

test("asks a visitor to sign in", async (t) => {
  scratchData(t);
  assert.equal((await handle({ method: "GET", path: "/my/plots" })).status, 401);
});
