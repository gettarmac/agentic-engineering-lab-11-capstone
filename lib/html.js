import { readFileSync } from "node:fs";

const STYLESHEET = new URL("../public/fernrow.css", import.meta.url);

/** Pages are HTML strings built on the server. Anything from a person or the data goes through escapeHtml. */
export function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/** The page around every screen. `title` is plain text; `body` is HTML already escaped. */
export function page({ title, body }) {
  return [
    "<!doctype html>",
    '<html lang="en">',
    "<head>",
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    `<title>${escapeHtml(title)} – Fernrow</title>`,
    '<link rel="stylesheet" href="/fernrow.css">',
    "</head>",
    "<body>",
    "<main>",
    body,
    "</main>",
    "</body>",
    "</html>",
    "",
  ].join("\n");
}

export const htmlResponse = (status, html) => ({
  status,
  body: html,
  headers: { "Content-Type": "text/html; charset=utf-8" },
});

/** GET /fernrow.css, the stylesheet every page links to. */
export const stylesheet = () => ({
  status: 200,
  body: readFileSync(STYLESHEET, "utf8"),
  headers: { "Content-Type": "text/css; charset=utf-8" },
});
