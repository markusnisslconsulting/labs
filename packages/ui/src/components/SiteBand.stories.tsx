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
        Release notes
      </SiteBand>
      <SiteBand surface="white" spacing="compact">
        Changes
      </SiteBand>
      <SiteBand surface="tint" spacing="compact">
        Review
      </SiteBand>
      <SiteBand surface="field" spacing="compact">
        Testing
      </SiteBand>
      <SiteBand surface="navy" spacing="compact">
        Contact
      </SiteBand>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Release notes")).toBeVisible();
  },
};
export const German: StoryObj = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <div lang="de">
      <SiteBand surface="paper" spacing="section">
        Versionshinweise
      </SiteBand>
      <SiteBand surface="white" spacing="compact">
        Änderungen
      </SiteBand>
      <SiteBand surface="tint" spacing="compact">
        Prüfung
      </SiteBand>
      <SiteBand surface="field" spacing="compact">
        Tests
      </SiteBand>
      <SiteBand surface="navy" spacing="compact">
        Kontakt
      </SiteBand>
    </div>
  ),
};
