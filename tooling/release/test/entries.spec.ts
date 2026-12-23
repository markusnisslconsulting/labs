import { describe, expect, it } from "vitest";
import { siteEntry } from "../entries.ts";

describe("release entry documents", () => {
  it("qualifies site assets without changing route or fragment links", () => {
    const result = siteEntry(
      '<script src="./assets/a-12345678.js"></script><link href="./favicon.svg"><a href="/demo">Demo</a><a href="./demo">Relative demo</a><a href="#main">Skip</a>',
      "/releases/build",
    );
    expect(result).toContain('src="/releases/build/assets/a-12345678.js"');
    expect(result).toContain('href="/demo"');
    expect(result).toContain('href="./demo"');
    expect(result).toContain('href="/releases/build/favicon.svg"');
    expect(result).toContain('href="#main"');
    expect(result).not.toContain("<base");
  });
});
