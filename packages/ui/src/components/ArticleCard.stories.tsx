import { Card } from "./Card";
import { Stack } from "./Stack";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";
import { NARROW } from "../../.storybook/modes";
import { ArticleCard } from "./ArticleCard";
import { Articles } from "../examples/MainPage";
const meta = {
  id: "components-articlecard",
  title: "Patterns/Website/ArticleCard",
  component: ArticleCard,
  tags: ["autodocs", "stable"],
} satisfies Meta<typeof ArticleCard>;
export default meta;
export const English: StoryObj = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => <Articles lang="en" />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("link", { name: "The Chat Box Is a Log" }),
    ).toBeVisible();
  },
};
export const German: StoryObj = {
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  render: () => <Articles lang="de" />,
};

export const Variants: StoryObj = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: false, modes: { ...NARROW } } },
  render: () => (
    <Stack>
      <ArticleCard
        variant="featured"
        title="The Chat Box Is a Log"
        href="#article-summary"
        meta="User interfaces"
      >
        Where can your team see which changes still need approval?
      </ArticleCard>
      <ArticleCard
        variant="list"
        title="Declare Your Product's Verbs"
        href="#article-summary"
        meta="Product development"
      >
        Define the actions an AI agent can take in your application.
      </ArticleCard>
      <p id="article-summary">
        Both articles explore how teams work with AI agents.
      </p>
    </Stack>
  ),
};
export const Keyboard: StoryObj = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: Variants.render,
  play: async ({ canvas }) => {
    const links = canvas.getAllByRole("link");
    canvas.getByRole("link", { name: "The Chat Box Is a Log" }).focus();
    await userEvent.tab();
    await expect(links[1]).toHaveFocus();
  },
};
export const Standard: StoryObj = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <Card className="uix-article-card" data-variant="standard">
      <Card.Body>
        <Stack gap="sm">
          <div>Browser AI</div>
          <h2>
            <a href="./iframe.html?id=examples-main-page--english&viewMode=story#articles">
              On-Device AI in Chrome: What You Can Ship Today
            </a>
          </h2>
          <div>Which AI tasks can run directly on a user’s device?</div>
        </Stack>
      </Card.Body>
    </Card>
  ),
};
