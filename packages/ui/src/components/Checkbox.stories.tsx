import { booleanState } from "../../.storybook/booleanState";
import { expect, fn, userEvent } from "storybook/test";
import { RTL } from "../../.storybook/modes";
import { grouped } from "../../.storybook/argTypes";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Checkbox } from "./Checkbox";

const meta = {
  decorators: [booleanState("checked", "onCheckedChange")],

  args: {
    checked: false,
    defaultChecked: false,
    disabled: false,
    indeterminate: false,
    required: false,
    onCheckedChange: fn(),
  },

  id: "components-checkbox",
  title: "Components/Essentials/Checkbox",
  component: Checkbox,
  tags: ["autodocs", "stable"],
  argTypes: {
    ...grouped(
      "label",
      "checked",
      "defaultChecked",
      "indeterminate",
      "disabled",
      "onCheckedChange",
    ),
    defaultChecked: { control: false },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Unchecked: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  args: { label: "Extra shot" },
};

export const Checked: Story = {
  /* Interaction test, not an example: hidden from the sidebar by
     `!dev` so the catalogue lists states a reader can look at, and
     kept in the test run by the default `test` tag. */
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  args: { label: "Extra shot", checked: true },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("checkbox", { name: "Extra shot" }),
    ).toBeChecked();
  },
};

export const Indeterminate: Story = {
  /* Interaction test, not an example: hidden from the sidebar by
     `!dev` so the catalogue lists states a reader can look at, and
     kept in the test run by the default `test` tag. */
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  args: { label: "Select all", indeterminate: true },
  play: async ({ canvas }) => {
    const box = canvas.getByRole("checkbox", { name: "Select all" });
    // Base UI announces tri-state as aria-checked="mixed".
    await expect(box).toHaveAttribute("aria-checked", "mixed");
  },
};

export const Disabled: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  args: { label: "Extra shot", disabled: true },
};

/**
 * Reachable from the keyboard. Interaction only, so it does
 * not snapshot: the frame after tabbing is a focus state, not the
 * component's resting appearance.
 */
export const KeyboardReachable: Story = {
  /* Interaction test, not an example: hidden from the sidebar by
     `!dev` so the catalogue lists states a reader can look at, and
     kept in the test run by the default `test` tag. */
  tags: ["!dev"],
  args: Unchecked.args,
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvas }) => {
    await userEvent.tab();
    const target = canvas.getAllByRole("checkbox")[0]!;
    await expect(target).toHaveFocus();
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
  parameters: { chromatic: { disableSnapshot: false, modes: { ...RTL } } },
  render: () => (
    <div style={{ display: "grid", gap: "var(--uix-gap-lg)" }}>
      <Checkbox label="Unchecked" />
      <Checkbox label="Checked" defaultChecked />
      <Checkbox label="Indeterminate" indeterminate />
      <Checkbox label="Required" required />
      <Checkbox label="Disabled" disabled defaultChecked />
    </div>
  ),
};

/** Required, with a failed validation under it. */
export const RequiredWithError: Story = {
  /* The matrix above already photographs `required`; this story is the
     documented example, not a second baseline. The snapshot budget gate
     is what asked the question. */
  parameters: { chromatic: { disableSnapshot: true } },
  args: {
    label: "I accept the workshop terms",
    required: true,
    error: "Accept the terms to continue.",
  },
};

/** Showing the first error must not replace the control. */
export const AnErrorKeepsFocusAndState: Story = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  args: { label: "" },
  render: function Render() {
    const [error, setError] = useState<string>();
    return (
      <Checkbox
        label="Notify me"
        error={error}
        onCheckedChange={() => setError("Notifications are unavailable.")}
      />
    );
  },
  play: async ({ canvas }) => {
    const control = canvas.getByRole("checkbox");
    control.focus();
    await userEvent.keyboard(" ");
    await expect(await canvas.findByText(/unavailable/)).toBeVisible();
    await expect(control).toBeInTheDocument();
    await expect(control).toHaveFocus();
    await expect(control).toHaveAttribute("aria-checked", "true");
  },
};

/** The label is part of the control, so it reads as unavailable with it. */
export const DisabledLabel: StoryObj = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <div>
      <Checkbox label="Available" />
      <Checkbox label="Unavailable" disabled />
    </div>
  ),
  play: async ({ canvas }) => {
    const colour = (text: string) =>
      getComputedStyle(canvas.getByText(text)).color;
    await expect(colour("Unavailable")).not.toBe(colour("Available"));
  },
};
