import type { CSSProperties } from "react";
import { exampleHref } from "../../.storybook/examplePages";
import { expect, userEvent, fn } from "storybook/test";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";
import { SiteBand } from "./SiteBand";
import { Stack } from "./Stack";
import { Cluster } from "./Cluster";

const meta = {
  id: "components-button",
  title: "Components/Essentials/Button",
  component: Button,
  tags: ["autodocs", "stable"],
  args: { disabled: false, loading: false },
  argTypes: {
    variant: {
      control: "radio",
      options: ["solid", "outline", "ghost", "link"],
      table: { category: "Appearance", defaultValue: { summary: "solid" } },
    },
    tone: {
      control: "radio",
      options: ["accent", "neutral"],
      // `description` belongs at the argType root, not inside `table`.
      // Nested here it never rendered, and it took the docs page down
      // with "t.startsWith is not a function".
      description:
        "Fill family for the solid variant; outline, ghost and link record it without changing their look.",
      table: { category: "Appearance", defaultValue: { summary: "accent" } },
    },
    size: {
      control: "radio",
      options: ["sm", "md", "lg"],
      table: { category: "Appearance", defaultValue: { summary: "md" } },
    },
    disabled: {
      control: "boolean",
      table: { category: "State" },
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SolidAccent: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  args: { children: "Brew coffee" },
};

export const SolidNeutral: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  args: { tone: "neutral", children: "Accept" },
};

export const Outline: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  args: { variant: "outline", children: "Reset" },
};

export const Ghost: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  args: { variant: "ghost", children: "Skip" },
};

export const SmallRowPair: StoryObj = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <div style={{ display: "flex", gap: "var(--uix-gap-sm)" }}>
      <Button size="sm" tone="neutral">
        Accept
      </Button>
      <Button variant="outline" size="sm">
        Undo
      </Button>
    </div>
  ),
};

export const Large: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  args: { size: "lg", children: "Get started" },
};

export const Disabled: Story = {
  /* Interaction test, not an example: hidden from the sidebar by
     `!dev` so the catalogue lists states a reader can look at, and
     kept in the test run by the default `test` tag. */
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  args: { children: "Brew coffee", disabled: true },
  play: async ({ canvas }) => {
    // A disabled button stays in the DOM and keeps its accessible
    // name, so screen readers can still find the control.
    const button = canvas.getByRole("button", { name: "Brew coffee" });
    await expect(button).toBeDisabled();
    await expect(button).toHaveTextContent("Brew coffee");
  },
};

const styles = [
  { label: "Primary", variant: "solid", tone: "accent" },
  { label: "Secondary", variant: "solid", tone: "neutral" },
  { label: "Outline", variant: "outline", tone: "accent" },
  { label: "Ghost", variant: "ghost", tone: "accent" },
  { label: "Link", variant: "link", tone: "accent" },
] as const;

/** Reserve primary emphasis for the next step. Use a neutral fill for a
 * secondary action, an outline for an alternative and ghost for low emphasis. */
export const Matrix: StoryObj = {
  parameters: { chromatic: { disableSnapshot: false } },
  render: () => (
    <Stack gap="xl">
      {styles.map(({ label, variant, tone }) => (
        <Stack key={label} gap="sm" renderAs={<section />}>
          <h3 style={{ margin: 0, fontSize: "var(--uix-font-size-400)" }}>
            {label}
          </h3>
          <Cluster>
            <Button variant={variant} tone={tone} size="sm">
              Small
            </Button>
            <Button variant={variant} tone={tone}>
              Medium
            </Button>
            <Button variant={variant} tone={tone} size="lg">
              Large
            </Button>
          </Cluster>
        </Stack>
      ))}
      <Stack gap="sm" renderAs={<section />}>
        <h3 style={{ margin: 0, fontSize: "var(--uix-font-size-400)" }}>
          States
        </h3>
        <Cluster>
          <Button>Rest</Button>
          <Button disabled>Disabled</Button>
          <Button loading>Loading</Button>
          <Button variant="outline" disabled>
            Disabled outline
          </Button>
          <Button variant="ghost" disabled>
            Disabled ghost
          </Button>
          <Button variant="link" disabled>
            Disabled link
          </Button>
          <Button leading="+">Leading</Button>
          <Button trailing="→">Trailing</Button>
        </Cluster>
      </Stack>
    </Stack>
  ),
};

export const AsLink: Story = {
  /* Interaction test, not an example: hidden from the sidebar by
     `!dev` so the catalogue lists states a reader can look at, and
     kept in the test run by the default `test` tag. */
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  args: { children: "Read the article" },
  render: (args) => (
    <Button
      {...args}
      // The anchor's content comes from Button's children, which
      // jsx-a11y cannot see at this call site.
      renderAs={
        // eslint-disable-next-line jsx-a11y/anchor-has-content
        <a href={exampleHref("article", "components-button--as-link")} />
      }
    />
  ),
  play: async ({ canvas }) => {
    // A link that looks like a button must still BE a link: right-click,
    // middle-click and "open in new tab" all depend on the real element.
    const link = canvas.getByRole("link", { name: /Read the article/ });
    await expect(link).toHaveClass("uix-button");
    await expect(link).toHaveAttribute(
      "href",
      exampleHref("article", "components-button--as-link"),
    );
  },
};

/**
 * Reachable from the keyboard. Interaction only, so it does
 * not snapshot: the frame after tabbing is a focus state, not the
 * component's resting appearance.
 */
export const KeyboardReachable: Story = {
  /* Interaction test, not an example: hidden from the sidebar by
     `!dev` so the catalogue lists states a reader can look at, and
     kept in the test run by the default `test` tag. */
  tags: ["!dev"],
  args: SolidAccent.args,
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvas }) => {
    await userEvent.tab();
    const target = canvas.getAllByRole("button")[0]!;
    await expect(target).toHaveFocus();
  },
};

export const Loading: Story = {
  /* Interaction test, not an example: hidden from the sidebar by
     `!dev` so the catalogue lists states a reader can look at, and
     kept in the test run by the default `test` tag. */
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  args: { loading: true, children: "Saving", onClick: fn() },
  play: async ({ canvas, args }) => {
    const button = canvas.getByRole("button", { name: /Saving/ });
    // aria-disabled, not the native attribute: the button stays in the
    // tab order so a keyboard user does not lose their place mid-form.
    await expect(button).toHaveAttribute("aria-busy", "true");
    await expect(button).toHaveAttribute("aria-disabled", "true");
    await expect(button).not.toBeDisabled();
    await userEvent.click(button);
    button.focus();
    await userEvent.keyboard("{Enter} ");
    await expect(button).toHaveFocus();
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};
export const CallsToAction: StoryObj = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <>
      {(["paper", "navy"] as const).map((surface) => (
        <SiteBand key={surface} surface={surface}>
          <Cluster gap="lg">
            <Button
              renderAs={
                // eslint-disable-next-line jsx-a11y/anchor-has-content -- Button supplies the link text.
                <a href="./iframe.html?id=examples-main-page--english&viewMode=story#contact" />
              }
            >
              Book an intro call
            </Button>
            <Button
              variant="outline"
              lang="de"
              renderAs={
                // eslint-disable-next-line jsx-a11y/anchor-has-content -- Button supplies the link text.
                <a href="./iframe.html?id=examples-main-page--german&viewMode=story#contact" />
              }
            >
              Erstgespräch vereinbaren
            </Button>
            <Button
              variant="link"
              trailing="→"
              renderAs={
                // eslint-disable-next-line jsx-a11y/anchor-has-content -- Button supplies the link text.
                <a
                  href={exampleHref(
                    "article",
                    "components-button--calls-to-action",
                  )}
                />
              }
            >
              Read article
            </Button>
          </Cluster>
        </SiteBand>
      ))}
    </>
  ),
};

/** A link looks like the button beside it, and a wrapped label keeps off the edges. */
export const LinksAndWrappedLabels: StoryObj = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <>
      <Button>Save</Button>
      {/* eslint-disable-next-line jsx-a11y/anchor-has-content -- Button supplies the link text. */}
      <Button renderAs={<a href="#save" />}>Open</Button>
      <Button style={{ inlineSize: "8rem" }}>
        Compare every floor plan we have received so far
      </Button>
    </>
  ),
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button", { name: "Save" });
    const link = canvas.getByRole("link", { name: "Open" });
    for (const property of ["fontFamily", "textAlign", "height"] as const)
      await expect(getComputedStyle(link)[property]).toBe(
        getComputedStyle(button)[property],
      );
    await expect(button.getBoundingClientRect().height).toBeCloseTo(40, 1);
    const wrapped = canvas.getByRole("button", { name: /Compare/ });
    await expect(
      parseFloat(getComputedStyle(wrapped).paddingBlockStart),
    ).toBeGreaterThan(0);
  },
};

export const CustomLabel: StoryObj = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <div
      style={
        {
          "--uix-button-font": "var(--uix-font-display)",
          "--uix-button-font-weight": "500",
          "--uix-button-line-height": "1.25",
          "--uix-button-pad-x": "2rem",
          "--uix-button-lg-font-size": "1rem",
          "--uix-button-lg-pad-x": "1.25rem",
          "--uix-button-lg-gap": "1.25rem",
        } as CSSProperties
      }
    >
      <Button size="lg" trailing="→">
        Book an intro call
      </Button>
      <Button>Send</Button>
    </div>
  ),
  play: async ({ canvas }) => {
    const send = getComputedStyle(canvas.getByRole("button", { name: "Send" }));
    await expect(send.fontWeight).toBe("500");
    await expect(send.lineHeight).toBe("20px");
    await expect(send.paddingInlineStart).toBe("32px");
    const style = getComputedStyle(
      canvas.getByRole("button", { name: /Book/ }),
    );
    await expect(style.fontSize).toBe("16px");
    await expect(style.paddingInlineStart).toBe("20px");
    await expect(style.columnGap).toBe("20px");
  },
};
