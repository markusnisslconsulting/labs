import type { CSSProperties } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";
import { NARROW } from "../../.storybook/modes";
import { QuestionList } from "./QuestionList";

const meta = {
  id: "components-questionlist",
  title: "Patterns/Website/QuestionList",
  component: QuestionList,
  tags: ["autodocs", "stable"],
} satisfies Meta<typeof QuestionList>;
export default meta;

export const English: StoryObj = {
  parameters: { chromatic: { disableSnapshot: false, modes: { ...NARROW } } },
  render: () => (
    <QuestionList lang="en">
      <QuestionList.Item question="What should we bring to the intro call?">
        Bring a floor plan. Mark where it gets crowded.
      </QuestionList.Item>
      <QuestionList.Item open question="Who should join?">
        Invite someone who works in the office every day.
      </QuestionList.Item>
    </QuestionList>
  ),
};
export const German: StoryObj = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <QuestionList lang="de">
      <QuestionList.Item question="Was sollen wir zum Erstgespräch mitbringen?">
        Ein Grundriss genügt. Markieren Sie, wo es eng wird.
      </QuestionList.Item>
      <QuestionList.Item question="Wer nimmt teil?">
        Laden Sie eine Person ein, die täglich im Büro arbeitet.
      </QuestionList.Item>
    </QuestionList>
  ),
};
export const Toggle: StoryObj = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: English.render,
  play: async ({ canvas }) => {
    const answer = canvas.getByText(/Bring a floor plan/);
    await expect(answer).not.toBeVisible();
    await userEvent.click(canvas.getByText(/What should we bring/));
    await expect(answer).toBeVisible();
  },
};

export const Spacing: StoryObj = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <QuestionList
      style={{ "--uix-question-list-pad-y": "1.5rem" } as CSSProperties}
    >
      <QuestionList.Item question="Who should join?">
        Invite someone who works in the office every day.
      </QuestionList.Item>
    </QuestionList>
  ),
  play: async ({ canvas }) => {
    const summary = canvas.getByText("Who should join?").closest("summary")!;
    await expect(getComputedStyle(summary).paddingBlockStart).toBe("24px");
  },
};
