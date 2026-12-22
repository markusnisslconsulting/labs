import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { NARROW } from "../../.storybook/modes";

import { MainPage } from "./MainPage";
const meta = {
  title: "Examples/Main page",
  component: MainPage,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: { story: { inline: false, height: "650px" } },
  },
} satisfies Meta<typeof MainPage>;
export default meta;
type Story = StoryObj<typeof meta>;
export const English: Story = {
  args: { lang: "en" },
  parameters: {
    chromatic: { disableSnapshot: false, modes: { ...NARROW } },
  },
  render: (args) => <MainPage lang={args.lang} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("main")).toBeVisible();
    await expect(
      canvas.getByRole("link", { name: "Book an intro call" }),
    ).toBeVisible();
  },
};
export const German: Story = {
  args: { lang: "de" },
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  render: (args) => <MainPage lang={args.lang} />,
};
