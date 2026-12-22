import { describe, expect, it } from "vitest";

import { references, stripComments, undeclared } from "../tokens/references";

const known = new Set(["--uix-accent"]);
const names = (sources: Array<{ file: string; text: string }>) =>
  undeclared(sources, known).map(({ file, name }) => `${file} ${name}`);

describe("token references", () => {
  it("finds a name on the line after var(", () => {
    expect(
      references({
        file: "a.css",
        text: "a {\n  color: var(\n    --uix-x\n  );",
      }),
    ).toEqual([{ file: "a.css", name: "--uix-x", line: 3 }]);
  });

  it("keeps line numbers after a comment", () => {
    const text = stripComments("/* one\n var(--uix-old) */\nvar(--uix-x)");
    expect(references({ file: "a.css", text })).toEqual([
      { file: "a.css", name: "--uix-x", line: 3 },
    ]);
  });

  it("accepts a private property only in the file that declares it", () => {
    const own = {
      file: "a.css",
      text: "a{--uix-own: 1px; top: var(--uix-own)}",
    };
    const borrowed = { file: "b.css", text: "b{top: var(--uix-own)}" };
    expect(names([own, borrowed])).toEqual(["b.css --uix-own"]);
  });

  it("reports an alias to a token that does not exist", () => {
    expect(
      names([
        { file: "semantic.css", text: ":root{--uix-text: var(--uix-acent);}" },
        { file: "brand.css", text: "a{--uix-text: var(--uix-accent)}" },
      ]),
    ).toEqual(["semantic.css --uix-acent"]);
  });
});
