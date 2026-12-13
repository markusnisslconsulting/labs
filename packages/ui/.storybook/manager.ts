import { addons } from "storybook/manager-api";
import { GLOBALS_UPDATED, SET_GLOBALS } from "storybook/internal/core-events";
import { labsTheme } from "./theme";

addons.setConfig({
  theme: labsTheme("light"),
  sidebar: { collapsedRoots: ["foundations", "patterns", "examples"] },
});

addons.register("labs/appearance", (api) => {
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  let theme: unknown;
  const refresh = () =>
    api.setOptions({ theme: labsTheme(theme, system.matches) });
  function update({ globals }: { globals?: Record<string, unknown> }) {
    theme = globals?.["theme"];
    refresh();
  }
  api.on(SET_GLOBALS, update);
  api.on(GLOBALS_UPDATED, update);
  system.addEventListener("change", refresh);
});
