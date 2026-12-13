import { expect, userEvent } from "storybook/test";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Select } from "./Select";

const meta = {
  args: { required: false, hideLabel: false },

  id: "components-select",
  title: "Components/Essentials/Select",
  component: Select,
  subcomponents: { Option: Select.Option, Group: Select.Group },
  tags: ["autodocs", "stable"],
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SupplierRegion: Story = {
  name: "Coffee origin",
  parameters: { chromatic: { disableSnapshot: true } },
  args: {
    label: "Coffee origin",
    hint: "Choose the beans for your tasting.",
  },
  render: (args) => (
    <Select {...args}>
      <Select.Option value="et">Ethiopia</Select.Option>
      <Select.Option value="co">Colombia</Select.Option>
      <Select.Option value="br">Brazil</Select.Option>
    </Select>
  ),
};

const ORIGINS = [
  { value: "et", label: "Ethiopia" },
  { value: "co", label: "Colombia" },
  { value: "br", label: "Brazil" },
];

/**
 * Every state in one frame, and the component's only snapshotted story.
 */
export const Matrix: StoryObj = {
  parameters: { chromatic: { disableSnapshot: false } },
  render: () => (
    <div
      style={{ display: "grid", gap: "var(--uix-gap-xl)", maxWidth: "22rem" }}
    >
      <Select label="Rest" options={ORIGINS} />
      <Select
        label="With hint"
        hint="Choose the beans for your tasting."
        options={ORIGINS}
      />
      <Select label="Required" required options={ORIGINS} />
      <Select label="Disabled" options={ORIGINS} disabled />
    </div>
  ),
};

/**
 * Reachable and operable from the keyboard. Interaction only, so it does
 * not snapshot: the frame after tabbing is a focus state, not the
 * component's resting appearance.
 */
export const KeyboardReachable: Story = {
  /* Interaction test, not an example: hidden from the sidebar by
     `!dev` so the catalogue lists states a reader can look at, and
     kept in the test run by the default `test` tag. */
  tags: ["!dev"],
  args: SupplierRegion.args,
  render: SupplierRegion.render,
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvas }) => {
    await userEvent.tab();
    const target = canvas.getAllByRole("combobox")[0]!;
    await expect(target).toHaveFocus();
  },
};

/**
 * Required, with a hint and a failed validation — the combination that
 * was not expressible at all until Field existed. A required Select whose
 * value failed a server check had nowhere to put the message, so a form
 * with one in it grew a paragraph beside the component and wired
 * `aria-describedby` by hand.
 */
export const RequiredWithError: Story = {
  /* The matrix above already photographs `required`; this story is the
     documented example, not a second baseline. The snapshot budget gate
     is what asked the question. */
  parameters: { chromatic: { disableSnapshot: true } },
  args: {
    label: "Coffee origin",
    required: true,
    hint: "Choose the beans for your tasting.",
    error: "That origin is sold out. Choose another.",
    options: [
      { value: "et", label: "Ethiopia" },
      { value: "co", label: "Colombia" },
    ],
  },
};
