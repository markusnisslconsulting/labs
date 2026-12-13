import { expect } from "storybook/test";
import { NARROW } from "../../.storybook/modes";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./Badge";
import { Panel } from "./Panel";

const meta = {
  id: "components-panel",
  title: "Components/Essentials/Panel",
  component: Panel,
  // Slots are part of the API, so they belong in the props table.
  subcomponents: { Header: Panel.Header, Body: Panel.Body },
  tags: ["autodocs", "stable"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof Panel>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A named landmark: screen reader users can jump to it by label. */
export const Default: Story = {
  parameters: { chromatic: { disableSnapshot: false, modes: { ...NARROW } } },
  args: {
    label: "Coffee workshop",
    children: <p>Bring your favourite beans and a hand grinder.</p>,
  },
};

/** Anatomy slots for richer headers, composed on the same surface. */
export const WithSlots: StoryObj = {
  render: () => (
    <Panel aria-labelledby="workshop-title" aria-describedby="workshop-info">
      <Panel.Header actions={<Badge tone="success">Confirmed</Badge>}>
        <h2 id="workshop-title">Coffee with Markus</h2>
      </Panel.Header>
      <Panel.Body id="workshop-info">
        <p>Saturday at 10 am · Vienna</p>
      </Panel.Body>
    </Panel>
  ),
};

/**
 * The behaviour of Default, asserted. Hidden from the sidebar: the
 * frame after an assertion is the resting state again, so it would
 * show the reader a second copy of the example above.
 */
export const DefaultBehaviour: Story = {
  tags: ["!dev"],
  args: Default.args,
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("region", {
        name: "Coffee workshop",
      }),
    ).toBeVisible();
  },
};
