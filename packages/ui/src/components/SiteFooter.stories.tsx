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
    await expect(canvas.getByText("© Lindgren Studio")).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Questions" })).toBeVisible();
  },
};
export const German: StoryObj = {
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  render: () => <Colophon lang="de" />,
};

/** The component itself. The examples above show the markup it stands for. */
export const Component: StoryObj = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <SiteFooter identity="© Lindgren Studio" navigationLabel="Footer">
      <a href="#top">Back to top</a>
    </SiteFooter>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("contentinfo")).toHaveTextContent("Lindgren");
    await expect(
      canvas.getByRole("navigation", { name: "Footer" }),
    ).toHaveTextContent("Back to top");
  },
};
