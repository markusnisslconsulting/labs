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
