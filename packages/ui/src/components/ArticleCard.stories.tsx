import { Card } from "./Card";
import { Stack } from "./Stack";
import type { ComponentPropsWithRef, CSSProperties } from "react";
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
  args: { alignRows: false },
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

/** The titles and summaries start level, however long the text above them is. */
export const AlignedRows: StoryObj = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 14rem))",
        columnGap: "var(--uix-gap-lg)",
      }}
    >
      <ArticleCard
        alignRows
        title="Measure the Doors First"
        href="#doors"
        meta="Moving"
        cover={<div style={{ background: "var(--uix-bg-tint)" }} />}
      >
        What to measure before moving day.
      </ArticleCard>
      <ArticleCard
        alignRows
        title="Daylight Reaches Further Than You Think in Most Offices"
        href="#daylight"
        meta="Lighting, published in the spring edition"
      >
        Which desks can do without a lamp until noon?
      </ArticleCard>
    </div>
  ),
  play: async ({ canvas }) => {
    const tops = (nodes: HTMLElement[]) =>
      nodes.map((node) => Math.round(node.getBoundingClientRect().top));
    const titles = tops(canvas.getAllByRole("heading"));
    await expect(titles[0]).toBe(titles[1]);
    const summaries = tops([
      canvas.getByText(/^What to measure/),
      canvas.getByText(/^Which desks/),
    ]);
    await expect(summaries[0]).toBe(summaries[1]);
  },
};
export const OwnProportions: StoryObj = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <ArticleCard
      variant="featured"
      title="Measure the Doors First"
      href="#doors"
      meta="Moving"
      cover={<span>Cover</span>}
      style={
        {
          "--uix-card-media-ratio": "16 / 9",
          "--uix-card-pad-x": "0",
          "--uix-article-card-title-font-size": "2rem",
          "--uix-article-card-gap": "0",
        } as CSSProperties
      }
    >
      What to measure before moving day.
    </ArticleCard>
  ),
  play: async ({ canvas }) => {
    await expect(
      getComputedStyle(canvas.getByText("Cover").parentElement!).aspectRatio,
    ).toBe("16 / 9");
    await expect(getComputedStyle(canvas.getByRole("link")).fontSize).toBe(
      "32px",
    );
    const meta = canvas.getByText("Moving").getBoundingClientRect();
    const title = canvas.getByRole("heading").getBoundingClientRect();
    await expect(title.top).toBeCloseTo(meta.bottom, 0);
  },
};
