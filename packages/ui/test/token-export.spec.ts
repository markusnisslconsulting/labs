import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const DIR = "packages/ui/tokens";

function leaves(node: unknown, path = ""): Array<[string, string, unknown]> {
  if (typeof node !== "object" || node === null) return [];
  const group = node as Record<string, unknown>;
  if ("$type" in group)
    return [[path, String(group["$type"]), group["$value"]]];
  return Object.entries(group).flatMap(([key, value]) =>
    leaves(value, path ? `${path}.${key}` : key),
  );
}

describe("exported design tokens", () => {
  it.each(readdirSync(DIR))("%s gives font stacks a font type", (file) => {
    const wrong = leaves(JSON.parse(readFileSync(join(DIR, file), "utf8")))
      .filter(([, type, value]) => {
        const stack = /sans-serif|serif|monospace/.test(JSON.stringify(value));
        return stack && type !== "fontFamily";
      })
      .map(([path, type]) => `${path}: ${type}`);
    expect(wrong).toEqual([]);
  });
});
