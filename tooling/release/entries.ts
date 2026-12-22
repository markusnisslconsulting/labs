import { readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

/** Qualify build-owned URLs without changing document or fragment navigation. */
export function siteEntry(html: string, prefix: string): string {
  return html.replace(
    /((?:src|href)=(["']))\.\/(?=assets\/|(?:favicon\.svg|logo\.webp)(?:["'?#]))/g,
    `$1${prefix}/`,
  );
}

export function managerEntry(html: string, prefix: string): string {
  if (!html.includes("<head>") || /<base\b|PREVIEW_URL/.test(html))
    throw new Error("Unsupported Storybook manager entry format");
  // These are build-generated resource URLs, including inline module imports.
  return html
    .replace(
      /(["'])\.\/(sb-[\w/-]+\.[\w]+|fonts\/[\w-]+\.woff2|favicon(?:-wrapper)?\.svg)/g,
      `$1${prefix}/$2`,
    )
    .replace(
      "<head>",
      `<head><script>window.PREVIEW_URL=${JSON.stringify(`${prefix}/iframe.html`)}</script>`,
    );
}

export function iframeEntry(prefix: string): string {
  return `<!doctype html><html><head><meta charset="utf-8"><script>location.replace(${JSON.stringify(`${prefix}/iframe.html`)}+location.search+location.hash)</script></head><body></body></html>\n`;
}

export async function qualifyRuntime(storybook: string, prefix: string) {
  const file = join(storybook, "sb-manager/globals-runtime.js");
  let runtime = await readFile(file, "utf8");
  for (const [path, before, after] of [
    ["index.json", 'STORY_INDEX_PATH = "./', '"'],
    ["iframe.html", 'new URL("', '", '],
  ] as const) {
    const source = before + path + after;
    if (runtime.split(source).length !== 2)
      throw new Error(`Unsupported Storybook address of ${path}`);
    runtime = runtime.replace(
      source,
      before.replace("./", "") + `${prefix}/${path}` + after,
    );
  }
  await writeFile(file, runtime);
  await qualifyServices(storybook, `${prefix}/services/`);
}

/** The manager and its add-ons each bundle the address of the docgen data. */
async function qualifyServices(storybook: string, address: string) {
  let found = false;
  for (const folder of ["sb-manager", "sb-addons"]) {
    const names = await readdir(join(storybook, folder), {
      recursive: true,
    }).catch((error: NodeJS.ErrnoException) => {
      if (error.code === "ENOENT") return [];
      throw error;
    });
    for (const name of names.filter((name) => name.endsWith(".js"))) {
      const file = join(storybook, folder, name);
      const code = await readFile(file, "utf8");
      const qualified = code.replaceAll(
        '"./services/"',
        JSON.stringify(address),
      );
      if (/["'`]\.\/services\/["'`$]/.test(qualified))
        throw new Error(`Unsupported Storybook address of services in ${name}`);
      if (qualified === code) continue;
      found = true;
      await writeFile(file, qualified);
    }
  }
  if (!found) throw new Error("Unsupported Storybook address of services");
}
