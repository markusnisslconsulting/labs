import { useEffect, useRef, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { TypographySpecimens } from "../../.storybook/brand/BrandSpecimens";
import { consulting } from "@markusnisslconsulting/brand";
import { expect } from "storybook/test";
import { Card } from "../components/Card";
import { Container } from "../components/Container";
import { PageHeader } from "../components/PageHeader";
import { Section } from "../components/Section";
import { Stack } from "../components/Stack";
import "../styles/editorial.css";

const meta = {
  title: "Foundations/Typography",
  parameters: { layout: "padded" },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Reference: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  render: () => <TypographySpecimens />,
};

const specimens = {
  "Page title": ".uix-pageheader-title",
  Introduction: ".uix-pageheader-description",
  "Section title": ".uix-section-title",
  "Card title": ".mn-card-title",
  Paragraph: ".mn-copy",
};

function RenderedMetrics() {
  const ref = useRef<HTMLDListElement>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  useEffect(() => {
    const frame = ref.current?.closest(".mn-frame");
    if (!frame) return;
    const measure = () => {
      const current: Record<string, string> = {};
      for (const [label, selector] of Object.entries(specimens)) {
        const node = frame.querySelector(selector);
        if (!node) continue;
        const css = getComputedStyle(node);
        const left =
          node.getBoundingClientRect().left -
          frame.getBoundingClientRect().left;
        current[label] = [
          css.fontFamily.split(",")[0]?.replaceAll('"', ""),
          css.fontWeight,
          parseFloat(css.fontSize).toFixed(2) +
            "px / " +
            parseFloat(css.lineHeight).toFixed(2) +
            "px",
          left.toFixed(1) + "px from left",
        ].join(" · ");
      }
      setValues(current);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);
  return (
    <dl ref={ref}>
      {Object.entries(values).map(([role, value]) => (
        <div key={role}>
          <dt>{role}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export const PublicPages: Story = {
  parameters: {
    layout: "fullscreen",
    chromatic: { disableSnapshot: true },
  },
  render: () => (
    <div className="mn-frame public-type">
      <Container>
        <Stack gap="xl">
          <PageHeader
            className="mn-header"
            title="How an agent chooses a tool"
            description="Follow a request from the first question to the decision to call a tool."
          />
          <Section className="mn-section" title="What the agent can see">
            <p className="mn-copy">
              A travel planner has access to a timetable and a booking system.
              When someone asks about the last train home, the timetable is
              enough.
            </p>
            <Card className="mn-card">
              <Card.Header>
                <h3 className="mn-card-title">Try it in Labs</h3>
              </Card.Header>
              <Card.Body>
                <p className="mn-copy">
                  Change the request to a reservation and compare the tools the
                  agent selects.
                </p>
              </Card.Body>
            </Card>
          </Section>
          <details>
            <summary>Brand tokens and breakpoints</summary>
            <strong>Rendered size and line height</strong>
            <RenderedMetrics />
            {Object.entries({
              Default: consulting.editorial,
              ...consulting.narrow,
            }).map(([width, values]) => (
              <div key={width}>
                <strong>
                  {width === "Default" ? width : "Up to " + width}
                </strong>
                <dl>
                  {Object.entries(values).map(([name, value]) => (
                    <div key={name}>
                      <dt>
                        <code>--mn-{name}</code>
                      </dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </details>
        </Stack>
      </Container>
    </div>
  ),
  play: async ({ canvas }) => {
    const titles = canvas.getAllByRole("heading");
    const paragraph = canvas.getByText(/^A travel planner/);
    const summary = canvas.getByText(/^Change the request/);
    const size = (node: Element) => parseFloat(getComputedStyle(node).fontSize);
    const roles = [...titles, paragraph];
    for (const [i, role] of roles.entries()) {
      if (i) await expect(size(roles[i - 1]!)).toBeGreaterThan(size(role));
      const edge = role.classList.contains("mn-card-title")
        ? summary
        : paragraph;
      await expect(role.getBoundingClientRect().left).toBeCloseTo(
        edge.getBoundingClientRect().left,
        0,
      );
    }
    const frame = paragraph.closest(".mn-frame")!;
    const win = paragraph.ownerDocument.defaultView!;
    const rem = size(paragraph.ownerDocument.documentElement);
    const gutter =
      win.innerWidth *
      (win.matchMedia("(max-width: 36rem)").matches ? 0.045 : 0.05);
    const inset = Math.max(gutter, (frame.clientWidth - 68 * rem) / 2);
    await expect(
      paragraph.getBoundingClientRect().left -
        frame.getBoundingClientRect().left,
    ).toBeCloseTo(inset, 0);
    await expect(size(paragraph)).toBeCloseTo(
      rem * (win.matchMedia("(max-width: 44rem)").matches ? 1.0625 : 1.125),
      2,
    );
    await expect(size(summary)).toBe(size(paragraph));
    await expect(getComputedStyle(summary).lineHeight).toBe(
      getComputedStyle(paragraph).lineHeight,
    );
  },
};
