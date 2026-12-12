import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { NARROW } from "../../.storybook/modes";
import { SiteBand } from "./SiteBand";

const meta = {
  title: "Components/SiteBand",
  component: SiteBand,
  tags: ["autodocs", "stable"],
} satisfies Meta<typeof SiteBand>;
export default meta;
export const English: StoryObj = {
  parameters: { chromatic: { disableSnapshot: false, modes: { ...NARROW } } },
  render: () => (
    <div lang="en">
      <SiteBand surface="paper" spacing="section">
        AI consulting in Vienna
      </SiteBand>
      <SiteBand surface="white" spacing="compact">
        Enterprise AI &amp; RAG
      </SiteBand>
      <SiteBand surface="tint" spacing="compact">
        Independent AI second opinion
      </SiteBand>
      <SiteBand surface="field" spacing="compact">
        AI agents in production
      </SiteBand>
      <SiteBand surface="navy" spacing="compact">
        Book an intro call
      </SiteBand>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText("AI consulting in Vienna")).toBeVisible();
  },
};
export const German: StoryObj = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <div lang="de">
      <SiteBand surface="paper" spacing="section">
        KI-Beratung in Wien
      </SiteBand>
      <SiteBand surface="white" spacing="compact">
        Enterprise-KI-Architektur und RAG
      </SiteBand>
      <SiteBand surface="tint" spacing="compact">
        Unabhängige KI-Zweitmeinung
      </SiteBand>
      <SiteBand surface="field" spacing="compact">
        KI-Agenten zuverlässig in Produktion
      </SiteBand>
      <SiteBand surface="navy" spacing="compact">
        Erstgespräch vereinbaren
      </SiteBand>
    </div>
  ),
};
