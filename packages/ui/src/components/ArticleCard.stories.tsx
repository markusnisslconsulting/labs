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
        title="How long does a commit wait?"
        href={exampleHref("article", "components-articlecard--english")}
        meta="Analysis · 6 min"
      >
        Trace queue time across ten builds.
      </ArticleCard>
      <ArticleCard
        variant="list"
        title="Separate test data"
        href={exampleHref("article", "components-articlecard--english")}
        meta="Guide · 4 min"
      >
        Run two builds in parallel.
      </ArticleCard>
    </Stack>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("link", { name: "How long does a commit wait?" }),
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
    canvas.getByRole("link", { name: "How long does a commit wait?" }).focus();
    await userEvent.tab();
    await expect(links[1]).toHaveFocus();
  },
};
export const Standard: StoryObj<typeof meta> = {
  parameters: { chromatic: { disableSnapshot: true } },
  args: {
    title: "A clean test database",
    href: "./iframe.html?id=examples-main-page--english&viewMode=story#articles",
    meta: "Guide · 4 min",
    children: "Compare schema copies with transaction rollback.",
  },
};
