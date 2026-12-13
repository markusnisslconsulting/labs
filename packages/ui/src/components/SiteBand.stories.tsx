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
        <Container>AI consulting in Vienna</Container>
      </div>
      <div
        className="uix-site-band"
        data-uix-surface="white"
        data-spacing="compact"
      >
        <Container>Enterprise AI &amp; RAG</Container>
      </div>
      <div
        className="uix-site-band"
        data-uix-surface="tint"
        data-spacing="compact"
      >
        <Container>Independent AI second opinion</Container>
      </div>
      <div
        className="uix-site-band"
        data-uix-surface="field"
        data-spacing="compact"
      >
        <Container>AI agents in production</Container>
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
    await expect(canvas.getByText("AI consulting in Vienna")).toBeVisible();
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
        <Container>KI-Beratung in Wien</Container>
      </div>
      <div
        className="uix-site-band"
        data-uix-surface="white"
        data-spacing="compact"
      >
        <Container>Enterprise-KI-Architektur und RAG</Container>
      </div>
      <div
        className="uix-site-band"
        data-uix-surface="tint"
        data-spacing="compact"
      >
        <Container>Unabhängige KI-Zweitmeinung</Container>
      </div>
      <div
        className="uix-site-band"
        data-uix-surface="field"
        data-spacing="compact"
      >
        <Container>KI-Agenten zuverlässig in Produktion</Container>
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
