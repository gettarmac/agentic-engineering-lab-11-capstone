/** Puts the app behind HTTP on PORT (default 3000). Forms and JSON both arrive as an object. */
import { createServer } from "node:http";

import { handle } from "./lib/app.js";
import { memberIdFromCookie } from "./lib/session.js";

async function readBody(request) {
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  const text = Buffer.concat(chunks).toString("utf8");
  if (!text) return null;
  const type = request.headers["content-type"] ?? "";
  if (type.includes("application/json")) return JSON.parse(text);
  return Object.fromEntries(new URLSearchParams(text));
}

const server = createServer(async (request, response) => {
  try {
    const result = await handle({
      method: request.method,
      path: request.url,
      memberId: memberIdFromCookie(request.headers.cookie),
      body: await readBody(request),
    });
    const isText = typeof result.body === "string";
    response.writeHead(result.status, {
      "Content-Type": isText ? "text/html; charset=utf-8" : "application/json",
      ...result.headers,
    });
    response.end(isText ? result.body : result.body == null ? "" : JSON.stringify(result.body));
  } catch (error) {
    console.error(error);
    response.writeHead(500, { "Content-Type": "application/json" });
    response.end(JSON.stringify({ error: "something went wrong" }));
  }
});

const port = Number(process.env.PORT ?? 3000);
server.listen(port, () => console.log(`Fernrow on http://localhost:${port}`));
