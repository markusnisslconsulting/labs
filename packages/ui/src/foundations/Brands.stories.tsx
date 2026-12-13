import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Columns } from "../components/Columns";
import { Stack } from "../components/Stack";
import { Cluster } from "../components/Cluster";
import { Panel } from "../components/Panel";
import { Button } from "../components/Button";
import { Badge } from "../components/Badge";
import { TextField } from "../components/TextField";
import "./Brands.css";

const meta = {
  title: "Foundations/Brands",
  parameters: { layout: "padded" },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const names = {
  consulting: "Consulting",
  coaching: "Coaching",
  modern: "Modern",
};
function BrandExample({ brand }: { brand: keyof typeof names }) {
  const [saved, setSaved] = useState(false);
  const name = names[brand];
  return (
    <Panel data-brand={brand} className="brand-example" aria-label={name}>
      <Stack gap="lg">
        <Cluster justify="between">
          <span className="brand-example-logo" aria-hidden="true" />
          <Badge>{name}</Badge>
        </Cluster>
        <Stack gap="sm">
          <h2 data-face="display">
            {brand !== "coaching"
              ? "Run a coffee tasting"
              : "When work follows you home"}
          </h2>
          <p data-face="body">
            {brand !== "coaching"
              ? "Compare two roasts with the same grind and water temperature. Record the differences you taste."
              : "You close the laptop, but part of you is still in the last meeting. Think about the first ten minutes after work."}
          </p>
          <p>
            <em>
              {brand !== "coaching"
                ? "What changed as the cup cooled?"
                : "What helps you leave work behind?"}
            </em>
          </p>
        </Stack>
        <TextField
          label="Workshop name"
          defaultValue={
            brand !== "coaching"
              ? "House blend tasting"
              : "Finding an end to the workday"
          }
        />
        <Cluster gap="sm">
          <Button
            disabled={false}
            loading={false}
            onClick={() => setSaved(true)}
          >
            Save example
          </Button>
          <Button variant="outline" onClick={() => setSaved(false)}>
            Reset
          </Button>
          <Button disabled>Unavailable</Button>
        </Cluster>
        <p role="status">
          {saved ? "Example saved locally." : "No changes saved."}
        </p>
        <Panel className="brand-example-raised">
          <Stack gap="sm">
            <strong>Shared parts, different roles</strong>
            <p>Spacing, corners, elevation and type follow the brand scope.</p>
          </Stack>
        </Panel>
      </Stack>
    </Panel>
  );
}

export const Comparison: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  render: () => (
    <Columns min="sm" gap="lg">
      <BrandExample brand="consulting" />
      <BrandExample brand="coaching" />
      <BrandExample brand="modern" />
    </Columns>
  ),
};
