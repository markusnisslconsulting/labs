import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { AnchorMdx } from "@storybook/addon-docs/blocks";
import type { StoryIndex } from "storybook/internal/types";
import { referenceEntries, type ReferenceEntry } from "./referenceEntries";

const destinations = [
  ["guides-coffee-studio--docs", "Explore the recipe code"],
  ["guides-composition--docs", "Compose slots"],
  ["guides-accessibility--docs", "Label a form"],
  ["guides-keyboard--docs", "Keyboard controls"],
  ["guides-theming--docs", "Apply the brand"],
  ["foundations-tokens--docs", "Browse tokens"],
] as const;

export function AvailableReferences() {
  const [entries, setEntries] = useState<ReferenceEntry[] | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch("./index.json", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not load the Storybook index");
        const selected = referenceEntries(
          (await response.json()) as StoryIndex,
        );
        if (
          !selected.some((entry) =>
            destinations.some(([id]) => id === entry.id),
          )
        )
          throw new Error("No reference pages in the index");
        if (!controller.signal.aborted) setEntries(selected);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, []);
  if (failed)
    return (
      <p>
        Reference links could not be loaded. Use the sidebar to browse the
        workbench.
      </p>
    );
  if (!entries) return <p role="status">Loading reference links…</p>;
  return (
    <nav className="sb-unstyled labs-links" aria-label="Workbench references">
      {destinations.map(([id, label]) => {
        const entry = entries.find((item) => item.id === id);
        return (
          entry && (
            <AnchorMdx
              key={id}
              target="_self"
              href={`?path=/${entry.type}/${id}`}
            >
              {label}
              <ArrowRight size={16} aria-hidden />
            </AnchorMdx>
          )
        );
      })}
    </nav>
  );
}
