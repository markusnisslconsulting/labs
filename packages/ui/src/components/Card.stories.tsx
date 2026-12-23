import type { CSSProperties } from "react";
import { consulting } from "@markusnisslconsulting/brand";
import { expect } from "storybook/test";
import { NARROW } from "../../.storybook/modes";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./Badge";
import { Card } from "./Card";

const meta = {
  id: "components-card",
  title: "Components/Essentials/Card",
  component: Card,
  // Slots are part of the API, so they belong in the props table.
  subcomponents: {
    Media: Card.Media,
    Header: Card.Header,
    Body: Card.Body,
    Footer: Card.Footer,
  },
  tags: ["autodocs", "stable"],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj;

export const WithSlots: Story = {
  /* Not the snapshotted frame any more: `Matrix` below is, the same as every
     other component here. Card had `WithSlots` as its one frame from before
     that convention settled, and adding a second frame for the media slot
     would have made Card the only component with two. */
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <Card aria-labelledby="coffee-title">
      <Card.Header actions={<Badge tone="success">In stock</Badge>}>
        <h2 id="coffee-title">Markus Nissl Coffee</h2>
      </Card.Header>
      <Card.Body>
        <p>House blend · 250 g</p>
        <p>Adjust the reorder point and see when the next delivery is due.</p>
      </Card.Body>
      <Card.Footer>
        <a
          href="https://labs.markusnissl.com/webmcp"
          target="_blank"
          rel="noopener noreferrer"
        >
          Open the coffee demo in a new tab
        </a>
      </Card.Footer>
    </Card>
  ),
};

export const SlotsForwardTheirProps: Story = {
  render: () => (
    <Card aria-label="Supplier card">
      <Card.Header id="supplier-header">Nordwind Logistik</Card.Header>
      <Card.Body>
        <p>Every slot takes the attributes of the element it renders.</p>
      </Card.Body>
    </Card>
  ),
};

/** SlotsForwardTheirProps, asserted. Hidden: it renders the example above again. */
export const SlotsForwardTheirPropsBehaviour: Story = {
  tags: ["!dev"],
  args: SlotsForwardTheirProps.args,
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvas }) => {
    // article + aria-label, which was unreachable while the slots took
    // only children.
    await expect(
      canvas.getByRole("article", { name: "Supplier card" }),
    ).toBeVisible();
    await expect(canvas.getByText("Nordwind Logistik")).toHaveAttribute(
      "id",
      "supplier-header",
    );
  },
  render: () => (
    <Card aria-label="Supplier card">
      <Card.Header id="supplier-header">Nordwind Logistik</Card.Header>
      <Card.Body>
        <p>Every slot takes the attributes of the element it renders.</p>
      </Card.Body>
    </Card>
  ),
};

// Keep the subject inside the central 16:9 crop of each source.
const { navy, sky, tint, paper, muted } = consulting.palette;
const LANDSCAPE =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">
       <rect width="400" height="300" fill="${tint}"/>
       <circle cx="266" cy="114" r="44" fill="${paper}"/>
       <path fill="${sky}" d="M0 124 86 82l87 56 48-24 67 34 71-52 41 16V300H0Z"/>
       <path fill="${muted}" d="M400 135q-135 4-228 70L0 132v168h400Z"/>
       <path fill="${navy}" d="M0 118q184 32 400 167v15H0Z"/>
       <g stroke="${sky}" stroke-width="2" fill="none">
         <path d="M0 141Q130 158 300 290M0 159Q100 182 218 290M0 179Q80 210 154 290M0 204Q48 229 94 290M0 231Q24 251 47 290"/>
       </g>
       <g fill="${navy}">
         <path d="M59 149Q37 95 59 73Q80 103 59 149M82 153Q66 117 82 96Q99 113 82 153M309 170Q291 131 309 107Q324 129 309 170"/>
       </g>
     </svg>`,
  );

const PORTRAIT =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400">
       <rect width="300" height="400" fill="${sky}"/>
       <path fill="${tint}" d="M0 0h300v110L0 340Z"/>
       <circle cx="150" cy="206" r="73" fill="${muted}"/>
       <circle cx="150" cy="200" r="73" fill="${paper}"/>
       <circle cx="150" cy="200" r="62" fill="${tint}"/>
       <path stroke="${paper}" stroke-width="15" stroke-linecap="round" d="m187 221 24 13"/>
       <circle cx="150" cy="200" r="53" fill="${paper}"/>
       <circle cx="150" cy="200" r="47" fill="${navy}"/>
       <g fill="${paper}" transform="rotate(32 150 200)">
         <path d="M150 232q-3-28 0-58 3 30 0 58M150 188q-14-10 0-20 14 10 0 20"/>
         <path d="M148 199q-23-4-16-20ZM152 199q23-4 16-20ZM148 210q-27-1-24-20ZM152 210q27-1 24-20ZM148 220q-27 4-29-15ZM152 220q27 4 29-15Z"/>
       </g>
     </svg>`,
  );

/**
 * A banner image above the header.
 *
 * Both cards are given a picture of a different shape and both headers start
 * at the same height, which is the reason the slot fixes a ratio instead of
 * letting the image size itself. The cost is visible in the second card: the
 * portrait loses its top and bottom.
 */
export const WithMedia: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <div
      style={{
        display: "grid",
        gap: "var(--uix-gap-lg)",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 14rem), 1fr))",
      }}
    >
      <Card>
        <Card.Media>
          <img src={LANDSCAPE} alt="" />
        </Card.Media>
        <Card.Header>
          <h2>Single origin</h2>
        </Card.Header>
        <Card.Body>
          <p>Light roast · Citrus and black tea</p>
        </Card.Body>
      </Card>
      <Card>
        <Card.Media>
          <img src={PORTRAIT} alt="" />
        </Card.Media>
        <Card.Header>
          <h2>House blend</h2>
        </Card.Header>
        <Card.Body>
          <p>Medium roast · Hazelnut and cocoa</p>
        </Card.Body>
      </Card>
    </div>
  ),
};

/** Both headers sit at the same height, whatever shape the source was. */
export const WithMediaBehaviour: Story = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvas }) => {
    const headers = [
      canvas.getByText("Single origin"),
      canvas.getByText("House blend"),
    ].map((node) => node.getBoundingClientRect().top);
    expect(Math.abs(headers[0]! - headers[1]!)).toBeLessThan(1);
  },
  render: WithMedia.render,
};

/**
 * A square ratio, for a grid of product shots.
 *
 * `ratio` is the escape hatch from the 16:9 default, not a reason to set it
 * per card: two cards side by side with different ratios put their titles
 * back out of line.
 */
export const MediaRatio: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <Card style={{ maxWidth: "16rem" }}>
      <Card.Media ratio="1 / 1">
        <img src={PORTRAIT} alt="" />
      </Card.Media>
      <Card.Header>
        <h2>House blend · 250 g</h2>
      </Card.Header>
    </Card>
  ),
};

/**
 * Every shape of card in one frame: slots alone, a banner above them, and a
 * square ratio.
 *
 * The one snapshotted story, because a visual regression in the media slot
 * is the kind nothing here asserts — `object-fit` dropping, the top corners
 * losing their clip, the box collapsing when a source is portrait. The
 * behaviour test next to it only compares two headers' offsets, which stays
 * true while the picture is wrong.
 */
export const Matrix: Story = {
  parameters: { chromatic: { disableSnapshot: false, modes: { ...NARROW } } },
  render: () => (
    <div
      style={{
        display: "grid",
        gap: "var(--uix-gap-lg)",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 13rem), 1fr))",
        alignItems: "start",
      }}
    >
      <Card>
        <Card.Header>
          <h2>Coffee subscription</h2>
        </Card.Header>
        <Card.Body>
          <p>Two bags delivered every month.</p>
        </Card.Body>
        <Card.Footer>
          <Badge tone="success">Active</Badge>
        </Card.Footer>
      </Card>
      <Card>
        <Card.Media>
          <img src={LANDSCAPE} alt="" />
        </Card.Media>
        <Card.Header>
          <h2>Single origin</h2>
        </Card.Header>
        <Card.Body>
          <p>Light roast · 250 g</p>
        </Card.Body>
      </Card>
      <Card>
        <Card.Media>
          <img src={PORTRAIT} alt="" />
        </Card.Media>
        <Card.Header>
          <h2>House blend</h2>
        </Card.Header>
        <Card.Body>
          <p>Medium roast · 250 g</p>
        </Card.Body>
      </Card>
      <Card>
        <Card.Media ratio="1 / 1">
          <img src={PORTRAIT} alt="" />
        </Card.Media>
        <Card.Header>
          <h2>House blend · 250 g</h2>
        </Card.Header>
      </Card>
    </div>
  ),
};

/** Header, body and footer take the same horizontal padding. */
export const Padding: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <Card
      aria-label="Coffee subscription"
      style={
        {
          "--uix-card-pad-x": "1rem",
          "--uix-card-pad-y": "2rem",
        } as CSSProperties
      }
    >
      <Card.Header>Coffee subscription</Card.Header>
      <Card.Body>Two bags delivered every month.</Card.Body>
      <Card.Footer>Next delivery on Friday</Card.Footer>
    </Card>
  ),
  play: async ({ canvas }) => {
    for (const text of [/^Coffee/, /^Two bags/, /^Next/])
      await expect(
        getComputedStyle(canvas.getByText(text)).paddingInlineStart,
      ).toBe("16px");
    await expect(
      getComputedStyle(canvas.getByText(/^Two bags/)).paddingBlockStart,
    ).toBe("32px");
  },
};
