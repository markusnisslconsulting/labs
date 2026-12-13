import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { NARROW } from "../../.storybook/modes";
import { SiteFooter } from "./SiteFooter";
import { Colophon } from "../examples/MainPage";
const meta = {
  id: "components-sitefooter",
  title: "Patterns/Website/SiteFooter",
  component: SiteFooter,
  tags: ["autodocs", "stable"],
  parameters: {
    layout: "fullscreen",
    docs: { story: { inline: false, height: "174px" } },
  },
} satisfies Meta<typeof SiteFooter>;
export default meta;
export const English: StoryObj = {
  parameters: {
    chromatic: { disableSnapshot: false, modes: { ...NARROW } },
  },
  render: () => <Colophon lang="en" />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText("© Markus Nissl Consulting GmbH"),
    ).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Questions" })).toBeVisible();
  },
};
export const German: StoryObj = {
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  render: () => <Colophon lang="de" />,
};
