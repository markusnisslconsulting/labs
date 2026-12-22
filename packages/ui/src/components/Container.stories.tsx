import { expect } from "storybook/test";
import { NARROW } from "../../.storybook/modes";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Container } from "./Container";
import { Stack } from "./Stack";

const meta = {
  id: "components-container",
  title: "Components/Layout/Container",
  component: Container,
  tags: ["autodocs", "stable"],
} satisfies Meta<typeof Container>;

export default meta;
type Story = StoryObj<typeof meta>;

const Bar = ({ children }: { children: string }) => (
  <div
    style={{
      background: "var(--uix-bg-subtle)",
      border: "1px solid var(--uix-border-subtle)",
      padding: "var(--uix-gap-md)",
    }}
  >
    {children}
  </div>
);

export const Matrix: StoryObj = {
  parameters: { chromatic: { disableSnapshot: false, modes: { ...NARROW } } },
  render: () => (
    <Stack gap="lg">
      <Container width="app">
        <Bar>app — the widest a dense screen should grow</Bar>
      </Container>
      <Container width="prose">
        <Bar>prose — a reading measure in ch, so it tracks the font</Bar>
      </Container>
      <Container width="full">
        <Bar>full — opting out, visibly</Bar>
      </Container>
      <Container width="app" flush>
        <Bar>flush — no gutter, for a container inside another</Bar>
      </Container>
    </Stack>
  ),
};

/**
 * The measure is in `ch`, so it follows the element's own font size.
 *
 * A maximum in `rem` follows only the root font size, so larger text in the
 * same container would get fewer characters per line.
 */
export const TheProseMeasureTracksTheFont: Story = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  args: { children: null },
  render: () => (
    <Container width="prose" data-testid="prose">
      <p>Running text.</p>
    </Container>
  ),
  play: async ({ canvas }) => {
    const node = canvas.getByTestId("prose");
    const before = Number.parseFloat(getComputedStyle(node).maxInlineSize);
    node.style.fontSize = "32px";
    const after = Number.parseFloat(getComputedStyle(node).maxInlineSize);
    await expect(
      after,
      "the prose measure did not grow with the element's font, so it is not in ch",
    ).toBeGreaterThan(before * 1.5);
  },
};

/** Centring is the one margin a layout primitive owns. */
export const ItCentresItself: Story = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  args: { children: null },
  render: () => (
    <div style={{ inlineSize: "100%" }}>
      <Container width="prose" data-testid="centred">
        <p>Running text.</p>
      </Container>
    </div>
  ),
  play: async ({ canvas }) => {
    const element = canvas.getByTestId("centred");
    await element.ownerDocument.fonts.ready;
    const style = getComputedStyle(element);
    await expect(parseFloat(style.marginInlineStart)).toBeGreaterThan(0);
    // A ch-based width can leave auto margins one layout unit apart.
    await expect(
      Math.abs(
        parseFloat(style.marginInlineStart) - parseFloat(style.marginInlineEnd),
      ),
    ).toBeLessThan(0.05);
  },
};

/** Running text at a reading measure, inside a page at app width. */
export const ProseInsideAPage: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  args: { children: null },
  render: () => (
    <Container width="app">
      <Container width="prose" flush>
        <p>
          A measure in characters, so a line holds about as many words when the
          text is set larger, and stays comfortable to read.
        </p>
      </Container>
    </Container>
  ),
};
