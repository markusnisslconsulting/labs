import {
  DocsContainer,
  type DocsContainerProps,
} from "@storybook/addon-docs/blocks";
import { GLOBALS_UPDATED } from "storybook/internal/core-events";
import { useEffect, useState } from "react";
import { labsTheme } from "./theme";

type Globals = Record<string, unknown>;

function currentGlobals(context: DocsContainerProps["context"]) {
  const { store } = context as {
    store?: { userGlobals?: { get(): Globals } };
  };
  return store?.userGlobals?.get();
}

// Standalone MDX pages have no story decorator to apply the initial globals.
export function LabsDocs(props: DocsContainerProps) {
  const { context } = props;
  const [globals, setGlobals] = useState<Globals>(
    () => currentGlobals(context) ?? {},
  );
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => setDark(system.matches);
    // Isolated examples report their own defaults on the shared channel.
    const update = (event: { globals: Globals }) =>
      setGlobals(currentGlobals(context) ?? event.globals);
    sync();
    system.addEventListener("change", sync);
    context.channel.on(GLOBALS_UPDATED, update);
    return () => {
      system.removeEventListener("change", sync);
      context.channel.off(GLOBALS_UPDATED, update);
    };
  }, [context]);

  useEffect(() => {
    const root = document.documentElement;
    const brand = globals["brand"];
    root.dataset["brand"] =
      brand === "coaching" || brand === "modern" ? brand : "consulting";
    root.dataset["theme"] = String(globals["theme"] ?? "light");
    root.dir = globals["direction"] === "rtl" ? "rtl" : "ltr";
    if (globals["density"] && globals["density"] !== "default")
      root.dataset["density"] = String(globals["density"]);
    else delete root.dataset["density"];
    return () => {
      for (const attr of ["data-brand", "data-theme", "dir", "data-density"])
        root.removeAttribute(attr);
    };
  }, [globals]);
  return <DocsContainer {...props} theme={labsTheme(globals["theme"], dark)} />;
}
