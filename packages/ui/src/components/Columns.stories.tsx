import type { CSSProperties } from "react";
import { expect } from "storybook/test";
import { NARROW } from "../../.storybook/modes";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AppShell } from "./AppShell";
import { Card } from "./Card";
import { Columns } from "./Columns";
import { Split } from "./Split";
import { Stack } from "./Stack";

const meta = {
  id: "components-columns",
  title: "Components/Layout/Columns",
  component: Columns,
  tags: ["autodocs", "stable"],
} satisfies Meta<typeof Columns>;

export default meta;
type Story = StoryObj<typeof meta>;

const SUPPLIERS = ["Northwind", "Adria", "Kestrel", "Vale", "Halden", "Orsted"];

const Tile = ({ name }: { name: string }) => (
  <Card>
    <Card.Header>{name}</Card.Header>
    <Card.Body>
      <p>Active contract.</p>
    </Card.Body>
  </Card>
);

export const Matrix: StoryObj = {
  parameters: { chromatic: { disableSnapshot: false, modes: { ...NARROW } } },
  render: () => (
    <Stack gap="2xl">
      {(["sm", "md", "lg"] as const).map((min) => (
        <Columns key={min} min={min}>
          {SUPPLIERS.map((s) => (
            <Tile key={s} name={s} />
          ))}
        </Columns>
      ))}
    </Stack>
  ),
};

/**
 * The column count follows the container, not the viewport.
 *
 * The whole argument for `auto-fit` over breakpoints, and it is only worth
 * making if it holds: the same grid is put in two boxes of different widths
 * in one viewport, and has to answer differently in each. A media-query grid
 * cannot, because the window is the same width in both.
 */
export const TheContainerDecidesTheColumnCount: Story = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  args: { children: null },
  render: () => (
    <Stack gap="lg">
      <div style={{ inlineSize: "20rem" }} data-testid="narrow-box">
        <Columns min="sm">
          {SUPPLIERS.map((s) => (
            <Tile key={s} name={s} />
          ))}
        </Columns>
      </div>
      <div style={{ inlineSize: "60rem" }} data-testid="wide-box">
        <Columns min="sm">
          {SUPPLIERS.map((s) => (
            <Tile key={s} name={s} />
          ))}
        </Columns>
      </div>
    </Stack>
  ),
  play: async ({ canvas }) => {
    const columnsIn = (testId: string) => {
      const grid = canvas.getByTestId(testId).firstElementChild!;
      return getComputedStyle(grid).gridTemplateColumns.split(" ").length;
    };
    const narrow = columnsIn("narrow-box");
    const wide = columnsIn("wide-box");
    await expect(
      wide,
      `both boxes resolved to ${wide} columns in one viewport, so the grid ` +
        `is answering a question about the window`,
    ).toBeGreaterThan(narrow);
  },
};

/** A single column still fits a container narrower than the minimum. */
export const ItDoesNotOverflowANarrowContainer: Story = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  args: { children: null },
  render: () => (
    <div style={{ inlineSize: "8rem" }} data-testid="tiny">
      <Columns min="lg">
        <Tile name="Northwind" />
      </Columns>
    </div>
  ),
  play: async ({ canvas }) => {
    const box = canvas.getByTestId("tiny");
    const grid = box.firstElementChild as HTMLElement;
    await expect(
      grid.getBoundingClientRect().width,
      "the grid is wider than its container, which is the classic auto-fit " +
        "defect that min(100%, …) exists to prevent",
    ).toBeLessThanOrEqual(box.getBoundingClientRect().width + 1);
  },
};

/** A grid of supplier cards, the case this exists for. */
export const AGridOfCards: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  args: { children: null },
  render: () => (
    <Columns min="md" gap="lg">
      {SUPPLIERS.map((s) => (
        <Tile key={s} name={s} />
      ))}
    </Columns>
  ),
};

/** Each layout reads its slot from an ancestor, and a prop still wins. */
export const SlotsReachTheLayouts: StoryObj = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <div
      style={
        {
          inlineSize: "60rem",
          "--uix-columns-min": "25rem",
          "--uix-split-side": "10rem",
          "--uix-appshell-nav": "11rem",
          "--uix-card-media-ratio": "1",
        } as CSSProperties
      }
    >
      <Columns gap="none" data-testid="slot">
        <p>One</p>
        <p>Two</p>
        <p>Three</p>
      </Columns>
      <Columns gap="none" min="sm" data-testid="prop">
        <p>One</p>
        <Columns gap="none" data-testid="nested">
          <p>Two</p>
        </Columns>
        <p>Three</p>
      </Columns>
      <Split side="Side">Main</Split>
      <Split side="Wide side" sideWidth="lg">
        Main
      </Split>
      <AppShell nav="Links" navLabel="Primary">
        Page
      </AppShell>
      <Card>
        <Card.Media data-testid="media" />
        <Card.Media data-testid="media-prop" ratio="2 / 1" />
      </Card>
    </div>
  ),
  play: async ({ canvas }) => {
    const style = (element: HTMLElement) => getComputedStyle(element);
    const tracks = (id: string) =>
      style(canvas.getByTestId(id))
        .gridTemplateColumns.split(" ")
        // Unused tracks are listed with no width.
        .filter((track) => track !== "0px").length;
    await expect(tracks("slot")).toBe(2);
    await expect(tracks("prop")).toBe(3);
    await expect(
      style(canvas.getByTestId("nested")).getPropertyValue("--_min"),
      "the outer prop reached a grid that did not ask for it",
    ).toBe("25rem");
    await expect(style(canvas.getByText("Side")).flexBasis).toBe("160px");
    await expect(style(canvas.getByText("Wide side")).flexBasis).toBe("384px");
    await expect(style(canvas.getByRole("navigation")).flexBasis).toBe("176px");
    await expect(style(canvas.getByTestId("media")).aspectRatio).toBe("1 / 1");
    await expect(style(canvas.getByTestId("media-prop")).aspectRatio).toBe(
      "2 / 1",
    );
  },
};
