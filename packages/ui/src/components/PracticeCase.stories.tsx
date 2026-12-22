import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { NARROW } from "../../.storybook/modes";
import { PracticeCase } from "./PracticeCase";
import { CaseStudy } from "../examples/MainPage";
const meta = {
  id: "components-practicecase",
  title: "Patterns/Website/PracticeCase",
  component: PracticeCase,
  tags: ["autodocs", "stable"],
} satisfies Meta<typeof PracticeCase>;
export default meta;
export const English: StoryObj = {
  parameters: {
    chromatic: { disableSnapshot: false, modes: { ...NARROW } },
  },
  render: () => <CaseStudy lang="en" />,
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Finding")).toBeVisible();
  },
};
export const German: StoryObj = {
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  render: () => <CaseStudy lang="de" />,
};

/** The component itself. The examples above show the markup it stands for. */
export const Component: StoryObj = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <PracticeCase
      eyebrow="Case study"
      title="Why is there never a free room?"
      labels={{
        situation: "Situation",
        finding: "Finding",
        approach: "Approach",
      }}
      situation="Four rooms, all booked."
      finding="One booking in three went unused."
    >
      Release a room after ten minutes.
    </PracticeCase>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading")).toHaveTextContent("free room");
    const pairs = canvas
      .getAllByRole("definition")
      .map((node) => [
        node.previousElementSibling?.textContent,
        node.textContent,
      ]);
    await expect(pairs).toEqual([
      ["Situation", "Four rooms, all booked."],
      ["Finding", "One booking in three went unused."],
      ["Approach", "Release a room after ten minutes."],
    ]);
  },
};
