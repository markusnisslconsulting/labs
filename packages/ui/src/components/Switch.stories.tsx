import { booleanState } from "../../.storybook/booleanState";
import { expect, fn, userEvent, waitFor } from "storybook/test";
import { RTL } from "../../.storybook/modes";
import { grouped } from "../../.storybook/argTypes";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Switch } from "./Switch";

/**
 * Story policy, applied across the library:
 *
 * - Reference stories show a state and never change it. They are what
 *   the docs page documents and what Chromatic baselines.
 * - Interaction stories drive behaviour and are allowed to mutate. They
 *   opt out of snapshots, because Chromatic captures the frame AFTER
 *   play() resolves, so a mutating story silently baselines the state
 *   after the interaction rather than the state it is named for.
 *
 * This file is the reason the policy exists: `Off` used to click its own
 * label, so the off switch rendered, toggled itself on, and every human
 * and every snapshot saw an on switch called Off.
 */
const meta = {
  decorators: [booleanState("checked", "onCheckedChange")],

  id: "components-switch",
  title: "Components/Forms/Switch",
  component: Switch,
  tags: ["autodocs", "stable"],
  argTypes: {
    ...grouped(
      "label",
      "checked",
      "defaultChecked",
      "disabled",
      "onCheckedChange",
    ),
    defaultChecked: { control: false },
  },
  args: {
    checked: false,
    defaultChecked: false,
    disabled: false,
    required: false,
    onCheckedChange: fn(),
    label: "Compact rows",
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Off: Story = {
  /* Interaction test, not an example: hidden from the sidebar by
     `!dev` so the catalogue lists states a reader can look at, and
     kept in the test run by the default `test` tag. */
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("switch")).toHaveAttribute(
      "aria-checked",
      "false",
    );
  },
};

export const On: Story = {
  /* Interaction test, not an example: hidden from the sidebar by
     `!dev` so the catalogue lists states a reader can look at, and
     kept in the test run by the default `test` tag. */
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  args: { checked: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("switch")).toHaveAttribute(
      "aria-checked",
      "true",
    );
  },
};

export const Disabled: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  args: { disabled: true, checked: true },
};

export const TogglesFromTheLabel: Story = {
  /* Interaction test, not an example: hidden from the sidebar by
     `!dev` so the catalogue lists states a reader can look at, and
     kept in the test run by the default `test` tag. */
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvas }) => {
    const control = canvas.getByRole("switch");
    // The label text toggles too, so the whole row is the target.
    await userEvent.click(canvas.getByText("Compact rows"));
    await waitFor(() =>
      expect(control).toHaveAttribute("aria-checked", "true"),
    );
  },
};

export const TogglesWithTheKeyboard: Story = {
  /* Interaction test, not an example: hidden from the sidebar by
     `!dev` so the catalogue lists states a reader can look at, and
     kept in the test run by the default `test` tag. */
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvas }) => {
    const control = canvas.getByRole("switch");
    control.focus();
    await userEvent.keyboard(" ");
    await waitFor(() =>
      expect(control).toHaveAttribute("aria-checked", "true"),
    );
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
      <Switch label="Off" />
      <Switch label="On" defaultChecked />
      <Switch label="Disabled off" disabled />
      <Switch label="Disabled on" disabled defaultChecked />
      <Switch label="Required" required />
    </div>
  ),
};

/** With a hint under it, and required. */
export const RequiredWithHint: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  args: {
    label: "Send me the notes afterwards",
    required: true,
    hint: "One email per session, no digest.",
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
      <Switch
        label="Notify me"
        error={error}
        onCheckedChange={() => setError("Notifications are unavailable.")}
      />
    );
  },
  play: async ({ canvas }) => {
    const control = canvas.getByRole("switch");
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
      <Switch label="Available" />
      <Switch label="Unavailable" disabled />
    </div>
  ),
  play: async ({ canvas }) => {
    const colour = (text: string) =>
      getComputedStyle(canvas.getByText(text)).color;
    await expect(colour("Unavailable")).not.toBe(colour("Available"));
  },
};
