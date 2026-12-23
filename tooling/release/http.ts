import type { IncomingMessage, ServerResponse } from "node:http";
import { readFile, realpath } from "node:fs/promises";
import { extname, join, resolve, sep } from "node:path";

const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json",
};
function respond(
  request: IncomingMessage,
  response: ServerResponse,
  status: number,
  body: string | Buffer,
  type = "text/plain; charset=utf-8",
) {
  response.writeHead(status, {
    "Content-Type": type,
    "Content-Length": Buffer.byteLength(body),
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  });
  response.end(request.method === "HEAD" ? undefined : body);
}

/** Explicit document routes and exact static files, with no asset-to-SPA fallback. */
export function staticHandler(
  root: string,
  documents: Record<string, string> = {},
  release?: string,
) {
  const directory = resolve(root);
  const routes = Object.keys(documents);
  /** A file whose real path is inside the root, or undefined. */
  async function publicFile(target: string) {
    try {
      const file = await realpath(join(directory, target));
      if (!file.startsWith((await realpath(directory)) + sep)) return undefined;
      return { body: await readFile(file), type: types[extname(file)] };
    } catch (error) {
      const { code = "" } = error as NodeJS.ErrnoException;
      if (["ENOENT", "ENOTDIR", "EISDIR"].includes(code)) return undefined;
      throw error;
    }
  }
  return async (request: IncomingMessage, response: ServerResponse) => {
    if (!["GET", "HEAD"].includes(request.method ?? "")) {
      response.setHeader("Allow", "GET, HEAD");
      respond(request, response, 405, "Method not allowed");
      return;
    }
    let path: string;
    const [rawPath = "/", query] = (request.url ?? "/").split("?");
    try {
      path = decodeURIComponent(rawPath);
    } catch {
      respond(request, response, 400, "Invalid path");
      return;
    }
    if (
      !path.startsWith("/") ||
      path.includes("\\") ||
      path.includes("\0") ||
      path.split("/").some((part) => part.startsWith("."))
    ) {
      respond(request, response, 404, "Not found");
      return;
    }
    const redirect = routes.find((route) => path === `${route}/`);
    if (redirect) {
      response.writeHead(308, {
        Location: redirect + (query === undefined ? "" : `?${query}`),
        "Cache-Control": "no-store",
      });
      response.end();
      return;
    }
    let status = 200;
    const target = routes.includes(path) ? documents[path]! : path.slice(1);
    try {
      let file = await publicFile(target || "index.html");
      const entry =
        /^\/(?:releases\/[^/]+\/)?storybook\/(index|iframe)\.html$/.exec(
          /^\/storybook\/?$/.test(path) ? "/storybook/index.html" : path,
        )?.[1];
      if (!file && release && entry) {
        response.writeHead(302, {
          Location:
            `/releases/${release}/storybook/${entry}.html` +
            (query === undefined ? "" : `?${query}`),
          "Cache-Control": "no-store",
        });
        response.end();
        return;
      }
      if (
        !file &&
        routes.length &&
        !path.startsWith("/storybook/") &&
        path !== "/releases" &&
        !path.startsWith("/releases/") &&
        !extname(path) &&
        request.headers.accept?.includes("text/html")
      ) {
        file = await publicFile("404.html");
        status = 404;
      }
      if (!file?.type) {
        respond(request, response, 404, "Not found");
        return;
      }
      respond(request, response, status, file.body, file.type);
    } catch {
      respond(request, response, 500, "Unable to serve the preview");
    }
  };
}
