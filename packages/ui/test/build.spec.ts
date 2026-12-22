/**
 * The build cache has to see the files the build is made of.
 *
 * This file exists because of one measured defect. `build-storybook` was
 * given the `production` input set, copied from `build` — and `production`
 * ends with an exclusion for every `*.stories.tsx` in the project.
 *
 * That exclusion is correct for `build` and deliberate: the library bundle
 * does not contain stories, so a story change must not invalidate it, which
 * ADR 0009 records as a reason. Reused on `build-storybook` it inverts,
 * because a Storybook build is *made of* stories.
 *
 * Measured. With a warm cache and one word changed in a story:
 *
 *     production inputs -> Cache: 1/1 hit (100%), the word never reached dist
 *     storybook inputs  -> Cache: 0/1 hit, the word is in the emitted chunk
 *
 * The cost was not the stale bundle. Four gates depend on that build —
 * `browser-test`, `visual-test`, `visual-sweep`, `visual-axes` — so each of
 * them was testing the *previous* set of stories whenever the cache was
 * warm, and reporting success about a build nobody had made. Working around
 * it with `--skip-nx-cache` treats a wrong cache as a fact of life; the
 * cache was simply configured to ignore the input that matters.
 *
 * Both halves are asserted, because the two targets have to *differ* and a
 * single-sided rule invites somebody to make them the same.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

interface NxConfig {
  namedInputs: Record<string, string[]>;
  targetDefaults: Record<string, { inputs?: string[] }>;
}

const nx = JSON.parse(readFileSync("nx.json", "utf8")) as NxConfig;
const ui = JSON.parse(readFileSync("packages/ui/project.json", "utf8")) as {
  targets: Record<string, { inputs?: string[] }>;
};

/**
 * Flatten a target's inputs, following named-input references. Inputs in the
 * project replace the workspace defaults.
 *
 * Nx resolves a bare string as a named input when one exists and as a glob
 * otherwise, so this does the same. Depth is bounded by the set of names,
 * which is what stops a cycle.
 */
function patterns(target: string): string[] {
  const start = ui.targets[target]?.inputs ?? nx.targetDefaults[target]?.inputs;
  if (!start) throw new Error(`${target} declares no inputs`);

  const out: string[] = [];
  const seen = new Set<string>();
  const queue = [...start];
  while (queue.length) {
    const entry = queue.shift() as string;
    const named = nx.namedInputs[entry];
    if (named && !seen.has(entry)) {
      seen.add(entry);
      queue.push(...named);
      continue;
    }
    if (!named) out.push(entry);
  }
  return out;
}

/** Whether the resolved set excludes story files. */
const excludesStories = (target: string) =>
  patterns(target).some(
    (pattern) => pattern.startsWith("!") && pattern.endsWith("*.stories.tsx"),
  );

describe("nx cache inputs", () => {
  /**
   * A gate's own implementation is an input to it.
   *
   * The widest instance of everything above, and the last one found. Seven
   * cached targets run a script from `tooling/checks/`, and none of them counted
   * that script as an input. Measured: editing
   * `tooling/checks/stories/coverage.ts` so the check must fail, then running
   * `nx run ui:story-coverage`, reported "Story coverage passed — 49
   * components" from the cache.
   *
   * What that means is worse than a stale artefact. A gate could be broken,
   * or quietly weakened, and CI would keep replaying the previous pass until
   * something else in the project happened to change. The verdict would
   * outlive the code that produced it.
   *
   * `gateScripts` covers `tooling/checks/**` and `tooling/build/**` together rather than
   * naming each file. Coarse — editing any script invalidates every
   * script-driven gate — and the coarseness is the point: a per-file input
   * misses the shared helper a script imports, and those gates are seconds
   * each while a wrong one is invisible.
   */
  it("every target that runs a workspace script counts it as an input", () => {
    const nxConfig = nx as unknown as {
      namedInputs: Record<string, string[]>;
      targetDefaults: Record<string, { inputs?: string[] }>;
    };
    /* Every project, not `packages/ui` alone. Only `ui` runs a script from
       there today — measured — and hardcoding that path would be the same
       assumption one level up: the next project to add a script-driven
       target would sit outside the check that exists for it. */
    const missing: string[] = [];
    for (const root of ["packages", "apps"]) {
      if (!existsSync(root)) continue;
      for (const entry of readdirSync(root)) {
        const config = join(root, entry, "project.json");
        if (!existsSync(config)) continue;
        const project = JSON.parse(readFileSync(config, "utf8")) as {
          name?: string;
          targets: Record<string, { options?: unknown; inputs?: string[] }>;
        };
        const projectName = project.name ?? entry;

        for (const [name, target] of Object.entries(project.targets)) {
          const command = JSON.stringify(target.options ?? {});
          /* Only the ones that actually run something from there. A target
             whose command is `vitest` or `storybook build` is not
             implemented by a file in `tooling/checks/`. */
          if (!command.includes("tooling/")) {
            continue;
          }
          const inputs = target.inputs ??
            nxConfig.targetDefaults[name]?.inputs ?? ["default", "^default"];
          if (!inputs.includes("gateScripts")) {
            missing.push(`${projectName}:${name}`);
          }
        }
      }
    }

    expect(
      missing,
      "these targets are implemented by a file in tooling/checks/ or tooling/build/ and do " +
        "not count it as an input, so editing the check replays the previous " +
        "verdict",
    ).toEqual([]);
  });

  /**
   * Every project declares the targets the gate list runs.
   *
   * `nx run-many -t lint` runs lint for the projects that *have* a lint
   * target and says nothing about the ones that do not. So a new package
   * arrives unlinted and the run stays green — which is what happened to
   * `ui-mcp`: added without a lint target, it carried two
   * `@nx/enforce-module-boundaries` errors through three green CI runs. One
   * was real. Its tests reached into `../../ui/src`, which is a dependency on
   * another package's file layout rather than on its published surface, and
   * the rule that exists to catch exactly that had never been pointed at the
   * file.
   *
   * `test` is exemptible with a reason and the other two are not: a project
   * can legitimately have nothing to unit-test, and cannot legitimately be
   * unchecked.
   */
  const NO_UNIT_TESTS: Record<string, string> = {};

  it("every project declares lint and typecheck, and test or a reason", () => {
    const roots = ["packages", "apps"];
    const missing: string[] = [];

    for (const root of roots) {
      if (!existsSync(root)) continue;
      for (const entry of readdirSync(root)) {
        const config = join(root, entry, "project.json");
        if (!existsSync(config)) continue;
        const project = JSON.parse(readFileSync(config, "utf8")) as {
          name?: string;
          targets: Record<string, unknown>;
        };
        const targets = new Set(Object.keys(project.targets));
        const name = project.name ?? entry;

        for (const required of ["lint", "typecheck"]) {
          if (!targets.has(required)) {
            missing.push(`${name} has no ${required} target`);
          }
        }
        if (!targets.has("test") && !NO_UNIT_TESTS[name]) {
          missing.push(
            `${name} has no test target and no entry in NO_UNIT_TESTS`,
          );
        }
      }
    }

    expect(
      missing,
      "nx run-many runs a target for the projects that have it and reports " +
        "nothing about the projects that do not, so this is the only place " +
        "an unchecked project shows up",
    ).toEqual([]);
  });

  /* Cached test targets must declare every workspace file their specs read,
   * including paths supplied through tables rather than direct read calls. */
  it("every workspace file the tests read is an input", () => {
    const dir = "packages/ui/test";
    const named = new Map<string, string[]>();
    for (const entry of readdirSync(dir)) {
      if (!entry.endsWith(".spec.ts")) continue;
      const source = readFileSync(join(dir, entry), "utf8");
      for (const match of source.matchAll(
        /"([A-Za-z0-9_./-]+\.(?:ts|tsx|json|md|mjs|css|yml))"/g,
      )) {
        const path = match[1]!;
        /* Inside the project is covered by `default`; a relative specifier
           is an import rather than a file being read. */
        if (path.startsWith("packages/ui/") || path.startsWith(".")) continue;
        if (!existsSync(path)) continue;
        named.set(path, [...(named.get(path) ?? []), entry]);
      }
    }

    const declared = new Set(
      (
        JSON.parse(readFileSync("packages/ui/project.json", "utf8")) as {
          targets: Record<string, { inputs?: string[] }>;
        }
      ).targets["test"]?.inputs ?? [],
    );

    const undeclared = [...named.entries()]
      .filter(([path]) => !declared.has(`{workspaceRoot}/${path}`))
      .map(([path, where]) => `${path} (read by ${where.join(", ")})`);

    expect(
      undeclared,
      "these files are read by a cached test and are not among its inputs, " +
        "so editing one replays the previous result",
    ).toEqual([]);
  });

  it("the storybook build sees stories", () => {
    expect(
      excludesStories("build-storybook"),
      "build-storybook excludes *.stories.tsx from its inputs, so editing a " +
        "story leaves the cache warm and every gate that depends on this " +
        "build tests the previous one",
    ).toBe(false);
  });

  it("the library build does not, and that is deliberate", () => {
    expect(
      excludesStories("build"),
      "build now sees stories, so a story change invalidates the library " +
        "bundle it is not part of. ADR 0009 gives the reason for the " +
        "exclusion; if it has been removed on purpose, change the ADR in " +
        "the same commit",
    ).toBe(true);
  });
});
