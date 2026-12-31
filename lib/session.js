/**
 * Sign-in sessions. Owned by the platform team, who run sign-in for every Fernrow service:
 * see AGENTS.md before changing anything here. The cookie is `fernrow=<member id>.<signature>`,
 * signed with FERNROW_SESSION_SECRET.
 */
import { createHmac, timingSafeEqual } from "node:crypto";

const secret = () => process.env.FERNROW_SESSION_SECRET ?? "only-for-local-development";

const sign = (value) => createHmac("sha256", secret()).update(value).digest("base64url");

export function sessionCookie(memberId) {
  const value = String(memberId);
  return `fernrow=${value}.${sign(value)}; HttpOnly; SameSite=Lax; Path=/`;
}

export function memberIdFromCookie(header) {
  const match = /(?:^|;\s*)fernrow=(\d+)\.([\w-]+)/.exec(header ?? "");
  if (!match) return null;
  const expected = Buffer.from(sign(match[1]));
  const given = Buffer.from(match[2]);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  return Number(match[1]);
}
