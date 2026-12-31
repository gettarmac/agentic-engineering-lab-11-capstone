import assert from "node:assert/strict";
import test from "node:test";

import { handle, scratchData } from "./support.js";

test("shows how many people are waiting", async (t) => {
  scratchData(t);
  const result = await handle({ method: "GET", path: "/societies/hove-and-portslade/waiting-list" });
  assert.equal(result.status, 200);
  assert.match(result.body, /3 people are waiting/);
});

test("escapes the society's name", async (t) => {
  scratchData(t);
  const result = await handle({ method: "GET", path: "/societies/hove-and-portslade/waiting-list" });
  assert.match(result.body, /Hove &amp; Portslade Allotments/);
});

test("gives 404 for a society that does not exist", async (t) => {
  scratchData(t);
  assert.equal((await handle({ method: "GET", path: "/societies/nowhere/waiting-list" })).status, 404);
});
