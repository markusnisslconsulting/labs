import { Card } from "./Card";
import { Stack } from "./Stack";
import type { ComponentPropsWithRef } from "react";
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
/** Stands in for a router's link, which takes `to` instead of `href`. */
function RouterLink({
  to,
  children,
  ...rest
}: ComponentPropsWithRef<"a"> & { to: string }) {
  return (
    <a href={to} {...rest}>
      {children}
    </a>
  );
}
export const RouterLinkSlot: StoryObj = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <ArticleCard
      title="Measure the Doors First"
      meta="Moving"
      renderLink={<RouterLink to="#summary" className="own" />}
    >
      What to know before moving day.
    </ArticleCard>
  ),
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "Measure the Doors First" });
    await expect(link).toHaveAttribute("href", "#summary");
    await expect(link).toHaveClass("own");
  },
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
