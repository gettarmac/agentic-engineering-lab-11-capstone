/** The public waiting-list page for each society. */
import { findSocietyBySlug, listWaiting } from "./db.js";
import { HttpError } from "./errors.js";
import { escapeHtml, htmlResponse, page } from "./html.js";

/** GET /societies/:slug/waiting-list */
export function waitingListPage({ params }) {
  const society = findSocietyBySlug(params.slug);
  if (!society) throw new HttpError(404, "no such society");
  const waiting = listWaiting().filter((entry) => entry.societyId === society.id).length;
  const body = [
    `<h1>${escapeHtml(society.name)}: waiting list</h1>`,
    `<p>${waiting} people are waiting.</p>`,
    "<p>To join, ask at the site hut on a Saturday morning.</p>",
  ].join("\n");
  return htmlResponse(200, page({ title: `Waiting list, ${society.name}`, body }));
}
