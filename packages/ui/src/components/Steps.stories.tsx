import type { CSSProperties } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { NARROW } from "../../.storybook/modes";
import { Section } from "./Section";
import { Steps } from "./Steps";

const english = [
  { title: "Visit", body: "We follow your team for a day." },
  { title: "Count", body: "For a week we note which rooms are really used." },
  {
    title: "Rearrange",
    body: "You try the new layout before buying anything.",
  },
];
const german = [
  { title: "Besuch", body: "Wir begleiten Ihr Team einen Tag lang." },
  {
    title: "Zählung",
    body: "Eine Woche lang notieren wir, welche Räume genutzt werden.",
  },
  {
    title: "Umbau",
    body: "Sie testen die neue Aufteilung, bevor Sie etwas kaufen.",
  },
];

const step = ({ title, body }: { title: string; body: string }) => (
  <Steps.Item key={title} title={title}>
    {body}
  </Steps.Item>
);

const meta = {
  id: "components-steps",
  title: "Patterns/Website/Steps",
  component: Steps,
  tags: ["autodocs", "stable"],
  args: { layout: "list", variant: "circle" },
} satisfies Meta<typeof Steps>;
export default meta;

export const English: StoryObj = {
  parameters: { chromatic: { disableSnapshot: false, modes: { ...NARROW } } },
  render: () => (
    <Section title="How it works" lang="en">
      <Steps>{english.map(step)}</Steps>
      <Steps layout="columns">{english.map(step)}</Steps>
      <Steps variant="plain">{english.map(step)}</Steps>
      <Steps variant="plain" layout="columns">
        {english.map(step)}
      </Steps>
    </Section>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("listitem")).toHaveLength(12);
    await expect(
      canvas.getAllByRole("heading", { level: 3, name: "Visit" }),
    ).toHaveLength(4);
  },
};
export const German: StoryObj = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <Section title="So läuft es ab" lang="de">
      <Steps>{german.map(step)}</Steps>
    </Section>
  ),
};

/** Numbers without a circle. A fill keeps them readable on a tinted section. */
export const Plain: StoryObj = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <Section title="How it works" lang="en">
      <Steps
        variant="plain"
        style={
          { "--uix-steps-number-bg": "var(--uix-bg-subtle)" } as CSSProperties
        }
      >
        {english.map(step)}
      </Steps>
      <Steps variant="plain" layout="columns">
        {english.map(step)}
      </Steps>
    </Section>
  ),
  play: async ({ canvas }) => {
    const [list, columns] = canvas
      .getAllByRole("list")
      .map((node) => node.querySelector<HTMLElement>(".uix-steps-number")!);
    await expect(getComputedStyle(list!).borderTopColor).toBe(
      "rgba(0, 0, 0, 0)",
    );
    await expect(getComputedStyle(list!, "::before").content).toContain(
      "decimal-leading-zero",
    );
    await expect(columns!.getBoundingClientRect().height).toBeLessThan(
      list!.getBoundingClientRect().height,
    );
  },
};
