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
  args: { layout: "list" },
} satisfies Meta<typeof Steps>;
export default meta;

export const English: StoryObj = {
  parameters: { chromatic: { disableSnapshot: false, modes: { ...NARROW } } },
  render: () => (
    <Section title="How it works" lang="en">
      <Steps>{english.map(step)}</Steps>
      <Steps layout="columns">{english.map(step)}</Steps>
    </Section>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("listitem")).toHaveLength(6);
    await expect(
      canvas.getAllByRole("heading", { level: 3, name: "Visit" }),
    ).toHaveLength(2);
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
