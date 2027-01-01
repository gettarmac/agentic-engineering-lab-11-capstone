/**
 * The app without the network: `handle` takes one request and returns `{ status, body, headers }`.
 * `memberId` is the signed-in member (null for a visitor); `server.js` reads it from the session
 * cookie. The tests call `handle` directly.
 */
import { HttpError } from "./errors.js";
import { stylesheet } from "./html.js";
import { myPlots, showPlot } from "./plots.js";
import { waitingListPage } from "./waiting-list.js";

/** Method, path pattern, handler. `:name` matches one path segment. */
const ROUTES = [
  ["GET", "/fernrow.css", stylesheet],
  ["GET", "/plots/:id", showPlot],
  ["GET", "/my/plots", myPlots],
  ["GET", "/societies/:slug/waiting-list", waitingListPage],
];

function matchRoute(method, path) {
  for (const [routeMethod, pattern, handler] of ROUTES) {
    if (routeMethod !== method) continue;
    const params = {};
    const patternParts = pattern.split("/");
    const pathParts = path.split("/");
    if (patternParts.length !== pathParts.length) continue;
    const matched = patternParts.every((part, index) => {
      if (part.startsWith(":")) {
        params[part.slice(1)] = decodeURIComponent(pathParts[index]);
        return true;
      }
      return part === pathParts[index];
    });
    if (matched) return { handler, params };
  }
  return null;
}

/** One request: `{ method, path, memberId, body }`. A form's fields arrive in `body` as an object. */
export async function handle({ method, path, memberId = null, body = null }) {
  const route = matchRoute(method, path.split("?")[0]);
  if (!route) return { status: 404, body: { error: "no such page" }, headers: {} };
  try {
    const result = await route.handler({ memberId, params: route.params, body });
    return { headers: {}, ...result };
  } catch (error) {
    if (error instanceof HttpError) return { status: error.status, body: { error: error.message }, headers: {} };
    throw error;
  }
}
