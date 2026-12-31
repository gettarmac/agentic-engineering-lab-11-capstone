import assert from "node:assert/strict";
import test from "node:test";

import { memberIdFromCookie, sessionCookie } from "../lib/session.js";

test("signs and reads back a session cookie", () => {
  const cookie = sessionCookie(3).split(";")[0];
  assert.equal(memberIdFromCookie(cookie), 3);
});

test("rejects a cookie whose signature was changed", () => {
  const cookie = sessionCookie(3).split(";")[0];
  assert.equal(memberIdFromCookie(cookie.replace("fernrow=3.", "fernrow=4.")), null);
  assert.equal(memberIdFromCookie("fernrow=3.forged"), null);
});
