import type { CSSProperties } from "react";
import { Container } from "./Container";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { NARROW } from "../../.storybook/modes";
import { SiteBand } from "./SiteBand";

const meta = {
  id: "components-siteband",
  title: "Patterns/Website/SiteBand",
  component: SiteBand,
  tags: ["autodocs", "stable"],
} satisfies Meta<typeof SiteBand>;
export default meta;
export const English: StoryObj = {
  parameters: { chromatic: { disableSnapshot: false, modes: { ...NARROW } } },
  render: () => (
    <div lang="en">
      <div
        className="uix-site-band"
        data-uix-surface="paper"
        data-spacing="section"
      >
        <Container>Office planning in Sampletown</Container>
      </div>
      <div
        className="uix-site-band"
        data-uix-surface="white"
        data-spacing="compact"
      >
        <Container>Meeting rooms and quiet areas</Container>
      </div>
      <div
        className="uix-site-band"
        data-uix-surface="tint"
        data-spacing="compact"
      >
        <Container>A second opinion on your floor plan</Container>
      </div>
      <div
        className="uix-site-band"
        data-uix-surface="field"
        data-spacing="compact"
      >
        <Container>Moving to a new office</Container>
      </div>
      <div
        className="uix-site-band"
        data-uix-surface="navy"
        data-spacing="compact"
      >
        <Container>Book an intro call</Container>
      </div>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText("Office planning in Sampletown"),
    ).toBeVisible();
  },
};
export const German: StoryObj = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <div lang="de">
      <div
        className="uix-site-band"
        data-uix-surface="paper"
        data-spacing="section"
      >
        <Container>Büroplanung in Beispielstadt</Container>
      </div>
      <div
        className="uix-site-band"
        data-uix-surface="white"
        data-spacing="compact"
      >
        <Container>Besprechungsräume und Ruhezonen</Container>
      </div>
      <div
        className="uix-site-band"
        data-uix-surface="tint"
        data-spacing="compact"
      >
        <Container>Zweitmeinung zu Ihrem Grundriss</Container>
      </div>
      <div
        className="uix-site-band"
        data-uix-surface="field"
        data-spacing="compact"
      >
        <Container>Umzug in ein neues Büro</Container>
      </div>
      <div
        className="uix-site-band"
        data-uix-surface="navy"
        data-spacing="compact"
      >
        <Container>Erstgespräch vereinbaren</Container>
      </div>
    </div>
  ),
};

/** The component itself. The examples above show the markup it stands for. */
export const Component: StoryObj = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <SiteBand surface="navy" spacing="compact" data-testid="band">
      Book an intro call
    </SiteBand>
  ),
  play: async ({ canvas }) => {
    const band = canvas.getByTestId("band");
    await expect(band).toHaveAttribute("data-uix-surface", "navy");
    await expect(band).toHaveAttribute("data-spacing", "compact");
    await expect(getComputedStyle(band).colorScheme).toContain("dark");
  },
};

export const GutterAndPadding: StoryObj = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <div
      style={
        {
          "--uix-siteband-gutter": "3rem",
          "--uix-siteband-compact-pad-y": "0.5rem",
        } as CSSProperties
      }
    >
      <SiteBand spacing="compact">Book an intro call</SiteBand>
    </div>
  ),
  play: async ({ canvas }) => {
    const style = getComputedStyle(canvas.getByText("Book an intro call"));
    await expect(style.paddingInlineStart).toBe("48px");
    await expect(style.paddingBlockStart).toBe("8px");
  },
};
