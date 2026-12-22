import { booleanState } from "../../.storybook/booleanState";
import { expect, fn, userEvent } from "storybook/test";
import { grouped } from "../../.storybook/argTypes";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Chip } from "./Chip";

const meta = {
  decorators: [booleanState("active", "onActiveChange")],

  args: {
    interactive: false,
    active: false,
    defaultActive: false,
    disabled: false,
    onActiveChange: fn(),
  },

  id: "components-chip",
  title: "Components/Data display/Chip",
  component: Chip,
  tags: ["autodocs", "stable"],
  argTypes: {
    ...grouped("interactive", "active", "children", "onActiveChange"),
    defaultActive: { control: false },
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A plain label. Renders a span; nothing here is focusable. */
export const StaticTag: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  args: { children: "Single origin" },
};

/** A filter. Native button with aria-pressed announcing the state. */
export const FilterOff: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  args: {
    interactive: true,
    active: false,
    children: "Light roast",
    onActiveChange: fn(),
  },
};

export const FilterActive: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  args: {
    interactive: true,
    active: true,
    children: "Light roast",
    onActiveChange: fn(),
  },
};

/** Reachable from the keyboard. Interaction only, so it does not snapshot. */
export const KeyboardReachable: Story = {
  /* Interaction test, not an example: hidden from the sidebar by
     `!dev` so the catalogue lists states a reader can look at, and
     kept in the test run by the default `test` tag. */
  tags: ["!dev"],
  args: FilterOff.args,
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvas }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("button")).toHaveFocus();
  },
};

/**
 * Every state in one frame.
 *
 * This is the story Chromatic photographs; the per-state stories above
 * opt out, so one component costs one image per theme instead of one per
 * variant. They still run as tests — disabling a snapshot does not
 * disable a play function — and they still document each state on its own
 * in the docs page. A reviewer also sees every combination side by side,
 * which is easier to judge than five separate images.
 */
export const Matrix: StoryObj = {
  parameters: { chromatic: { disableSnapshot: false } },
  render: () => (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "var(--uix-gap-sm)",
        alignItems: "center",
      }}
    >
      <Chip>static tag</Chip>
      <Chip interactive onActiveChange={() => {}}>
        filter off
      </Chip>
      <Chip interactive active onActiveChange={() => {}}>
        filter on
      </Chip>
      {/* Chip never declared `disabled` — it spreads onto a <button>, so
          the attribute went straight through — and Chip.css has styled
          `button.uix-chip:disabled` since the component existed. A state
          that is reachable and styled and has no picture is a state
          nobody can check. */}
      <Chip interactive disabled onActiveChange={() => {}}>
        filter unavailable
      </Chip>
    </div>
  ),
};

/** FilterActive, asserted. Hidden: it renders the example above again. */
export const FilterActiveBehaviour: Story = {
  tags: ["!dev"],
  args: FilterActive.args,
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvas }) => {
    const chip = canvas.getByRole("button", { name: "Light roast" });
    await expect(chip).toHaveAttribute("aria-pressed", "true");
  },
};

/** FilterOff, asserted. Hidden: it renders the example above again. */
export const FilterOffBehaviour: Story = {
  tags: ["!dev"],
  args: FilterOff.args,
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvas }) => {
    const chip = canvas.getByRole("button", { name: "Light roast" });
    await expect(chip).toHaveAttribute("aria-pressed", "false");
  },
};

/** StaticTag, asserted. Hidden: it renders the example above again. */
export const StaticTagBehaviour: Story = {
  tags: ["!dev"],
  args: StaticTag.args,
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("button")).toBeNull();
  },
};

/** A click handler runs beside the toggle and can cancel it. */
export const AClickHandlerKeepsTheToggle: StoryObj = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <>
      <Chip interactive onClick={() => {}}>
        Toggles
      </Chip>
      <Chip interactive onClick={(event) => event.preventDefault()}>
        Refuses
      </Chip>
    </>
  ),
  play: async ({ canvas }) => {
    const toggles = canvas.getByRole("button", { name: "Toggles" });
    const refuses = canvas.getByRole("button", { name: "Refuses" });
    await userEvent.click(toggles);
    await userEvent.click(refuses);
    await expect(toggles).toHaveAttribute("aria-pressed", "true");
    await expect(refuses).toHaveAttribute("aria-pressed", "false");
  },
};
