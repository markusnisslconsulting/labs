import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";
import { NARROW } from "../../.storybook/modes";
import { SiteHeader } from "./SiteHeader";
import { Masthead } from "../examples/MainPage";
const meta = {
  id: "components-siteheader",
  title: "Patterns/Website/SiteHeader",
  component: SiteHeader,
  tags: ["autodocs", "stable"],
  parameters: {
    layout: "fullscreen",
    docs: { story: { inline: false, height: "238px" } },
  },
} satisfies Meta<typeof SiteHeader>;
export default meta;
export const English: StoryObj = {
  parameters: {
    chromatic: { disableSnapshot: false, modes: { ...NARROW } },
  },
  render: () => <Masthead lang="en" />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("img", { name: "Markus Nissl" }),
    ).toBeVisible();
    await expect(
      canvas.getByRole("link", { name: "Book a call" }),
    ).toBeVisible();
  },
};
export const German: StoryObj = {
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  render: () => <Masthead lang="de" />,
};
export const MobileMenu: StoryObj = {
  tags: ["!dev"],
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  render: () => (
    <div style={{ maxWidth: "24rem" }}>
      <Masthead lang="en" />
    </div>
  ),
  play: async ({ canvas }) => {
    const menu = canvas.getByText("Menu").closest("summary")!;
    await expect(menu).toBeVisible();
    await expect(menu.parentElement).not.toHaveAttribute("open");
    await userEvent.click(menu);
    await expect(menu).toHaveFocus();
    await expect(menu.parentElement).toHaveAttribute("open");
    await userEvent.tab();
    await expect(canvas.getByRole("link", { name: "Services" })).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await expect(menu).toHaveFocus();
    await expect(menu.parentElement).not.toHaveAttribute("open");
  },
};
