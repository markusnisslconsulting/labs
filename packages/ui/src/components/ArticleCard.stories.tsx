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
      canvas.getByRole("link", { name: "A Desk Is Not a Meeting Room" }),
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
        title="A Desk Is Not a Meeting Room"
        href="#article-summary"
        meta="Workspaces"
      >
        Where can short conversations go?
      </ArticleCard>
      <ArticleCard
        variant="list"
        title="Measure the Doors First"
        href="#article-summary"
        meta="Moving"
      >
        What to measure before moving day.
      </ArticleCard>
      <p id="article-summary">
        Both articles are fictional and look at how teams use their office.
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
    canvas.getByRole("link", { name: "A Desk Is Not a Meeting Room" }).focus();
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
          <div>Lighting</div>
          <h2>
            <a href="./iframe.html?id=examples-main-page--english&viewMode=story#articles">
              Daylight Reaches Further Than You Think
            </a>
          </h2>
          <div>Which desks can do without a lamp until noon?</div>
        </Stack>
      </Card.Body>
    </Card>
  ),
};
