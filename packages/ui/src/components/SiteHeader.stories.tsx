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
/** The component itself. The examples above show the markup it stands for. */
export const Component: StoryObj = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <SiteHeader
      logo={<a href="#services">Lindgren Studio</a>}
      languages={<a href="#services">DE</a>}
      action={<a href="#services">Book a call</a>}
      menuLabel="Menu"
      navigationLabel="Primary"
    >
      <a href="#services">Services</a>
      <a href="#services">Articles</a>
    </SiteHeader>
  ),
};
export const MobileMenu: StoryObj = {
  tags: ["!dev"],
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  render: () => (
    <div style={{ maxWidth: "24rem" }}>
      {Component.render!({}, {} as never)}
    </div>
  ),
  play: async ({ canvas }) => {
    const menu = canvas.getByText("Menu").closest("summary")!;
    await expect(menu).toBeVisible();
    const target = menu.getBoundingClientRect();
    await expect(target.width).toBeGreaterThanOrEqual(44);
    await expect(target.height).toBeGreaterThanOrEqual(44);
    await expect(menu.parentElement).not.toHaveAttribute("open");
    await userEvent.click(menu);
    await expect(menu).toHaveFocus();
    await expect(menu.parentElement).toHaveAttribute("open");
    await expect(
      canvas.getByRole("link", { name: "Services" }).getBoundingClientRect()
        .height,
    ).toBeGreaterThanOrEqual(44);
    await userEvent.tab();
    await expect(canvas.getByRole("link", { name: "Services" })).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await expect(menu).toHaveFocus();
    await expect(menu.parentElement).not.toHaveAttribute("open");
  },
};

/** Moving on to the page closes the menu, by pointer or by keyboard. */
export const MenuClosesOutside: StoryObj = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <div style={{ maxInlineSize: "22rem" }}>
      {Component.render!({}, {} as never)}
      <button type="button" style={{ marginBlockStart: "20rem" }}>
        Page action
      </button>
    </div>
  ),
  play: async ({ canvas, canvasElement }) => {
    const details = canvasElement.querySelector("details")!;
    const outside = canvas.getByRole("button", { name: "Page action" });
    await userEvent.click(details.querySelector("summary")!);
    await expect(details).toHaveAttribute("open");
    await userEvent.click(outside);
    await expect(details).not.toHaveAttribute("open");
    await userEvent.click(details.querySelector("summary")!);
    outside.focus();
    await expect(details).not.toHaveAttribute("open");
  },
};
