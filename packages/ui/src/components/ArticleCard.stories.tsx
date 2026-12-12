import { Stack } from "./Stack";
import { exampleHref } from "../../.storybook/examplePages";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";
import { NARROW } from "../../.storybook/modes";
import { ArticleCard } from "./ArticleCard";
import { Articles } from "../examples/MainPage";
const meta = {
  title: "Components/ArticleCard",
  component: ArticleCard,
  tags: ["autodocs", "stable"],
} satisfies Meta<typeof ArticleCard>;
export default meta;
export const English: StoryObj = {
  parameters: { chromatic: { disableSnapshot: false, modes: { ...NARROW } } },
  render: () => (
    <Stack>
      <ArticleCard
        variant="featured"
        title="The Chat Box Is a Log"
        href={exampleHref("article", "components-articlecard--english")}
        meta="User interfaces"
      >
        Where can your team see which changes still need approval?
      </ArticleCard>
      <ArticleCard
        variant="list"
        title="Declare Your Product's Verbs"
        href={exampleHref("article", "components-articlecard--english")}
        meta="Product development"
      >
        Define the actions an AI agent can take in your application.
      </ArticleCard>
    </Stack>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("link", { name: "The Chat Box Is a Log" }),
    ).toBeVisible();
  },
};
export const German: StoryObj = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => <Articles lang="de" />,
};

export const Keyboard: StoryObj = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: English.render,
  play: async ({ canvas }) => {
    const links = canvas.getAllByRole("link");
    canvas.getByRole("link", { name: "The Chat Box Is a Log" }).focus();
    await userEvent.tab();
    await expect(links[1]).toHaveFocus();
  },
};
export const Standard: StoryObj<typeof meta> = {
  parameters: { chromatic: { disableSnapshot: true } },
  args: {
    title: "On-Device AI in Chrome: What You Can Ship Today",
    href: "./iframe.html?id=examples-main-page--english&viewMode=story#articles",
    meta: "Browser AI",
    children: "Which AI tasks can run directly on a user’s device?",
  },
};
