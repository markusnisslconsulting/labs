import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";
import { NARROW } from "../../.storybook/modes";
import { ServiceCard } from "./ServiceCard";
import { Services } from "../examples/MainPage";
const meta = {
  id: "components-servicecard",
  title: "Patterns/Website/ServiceCard",
  component: ServiceCard,
  tags: ["autodocs", "stable"],
} satisfies Meta<typeof ServiceCard>;
export default meta;
export const English: StoryObj = {
  parameters: {
    chromatic: { disableSnapshot: false, modes: { ...NARROW } },
  },
  render: () => <Services lang="en" />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("link", { name: /Discuss document search/ }),
    ).toBeVisible();
  },
};
export const German: StoryObj = {
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  render: () => <Services lang="de" />,
};

export const Keyboard: StoryObj = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: English.render,
  play: async ({ canvas }) => {
    const links = canvas.getAllByRole("link");
    canvas.getByRole("link", { name: /Discuss document search/ }).focus();
    await userEvent.tab();
    await expect(links[1]).toHaveFocus();
  },
};
