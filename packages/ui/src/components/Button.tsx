"use client";

import type { ComponentPropsWithRef, ReactNode } from "react";

import { cx } from "../cx";
import { blocked, renderAsElement, type Renderable } from "../renderAs";
import { Spinner } from "./Spinner";

import "./Button.css";

type Variant = "solid" | "outline" | "ghost" | "link";
type Tone = "accent" | "neutral";
type Size = "sm" | "md" | "lg";

interface ButtonOwnProps {
  children: ReactNode;
  variant?: Variant;
  tone?: Tone;
  size?: Size;
  /** Icon/content before the label. */
  leading?: ReactNode;
  /** Icon/content after the label. */
  trailing?: ReactNode;
  /**
   * Shows an inline spinner, sets `aria-busy` and refuses activation.
   * The label stays visible and readable.
   */
  loading?: boolean;
  /**
   * Render as a different element, keeping every Button style and
   * behaviour. The case this exists for is a link that has to look like
   * a button: `renderAs={<a href="/pricing" />}`.
   *
   * Same convention Base UI uses, so the library has one mental model
   * for polymorphism rather than an `as` prop here and a `render` prop
   * there. Without it, the only way to get a button-shaped link is to
   * copy the class names, and copied class names are how a design
   * system starts losing.
   */
  renderAs?: Renderable;
}

/**
 * Accepts every attribute of `<button>` in addition to the props above;
 * `className` merges with the component's own class.
 *
 * Written as an intersection rather than `interface … extends Omit<…>`,
 * which is what every other component uses. Button was the exception,
 * and its docs page died with "t.startsWith is not a function" while the
 * others rendered.
 */
export type ButtonProps = ButtonOwnProps &
  Omit<ComponentPropsWithRef<"button">, keyof ButtonOwnProps>;

/**
 * **Use it for** anything that performs an action. **Reach for something else when** the control navigates: pass `renderAs={<a href="…" />}` so it stays a link.
 *
 * Use one solid action per task. Choose an outline for alternatives.
 * Place icons in `leading` or `trailing` and keep the label visible.
 *
 * Accessibility: During `loading`, activation is blocked and focus stays on the button.
 * Screen readers receive `aria-busy` and `aria-disabled`. Use `disabled`
 * to remove an unavailable action from the tab order.
 *
 * ### Theming
 *
 * Override slots for this component. None is declared: each is
 * referenced with its semantic default inline, so a slot costs
 * nothing until something fills it. Set one on any ancestor.
 *
 * | Token | Default | Meaning |
 * | --- | --- | --- |
 * | `--uix-button-accent-bg` | `var(--uix-accent)` | Solid button background, accent tone |
 * | `--uix-button-accent-fg` | `var(--uix-text-on-accent)` | Solid button label, accent tone |
 * | `--uix-button-accent-hover-bg` | `color-mix(in srgb, var(--uix-accent) 90%, var(--uix-paper))` | Solid accent background on hover and focus, unless `--uix-button-accent-bg` is set |
 * | `--uix-button-link-hover-fg` | `var(--uix-accent)` | Link button label on hover and focus |
 * | `--uix-button-ghost-fg` | `var(--uix-text-primary)` | Ghost button label |
 * | `--uix-button-ghost-hover-bg` | `var(--uix-bg-subtle)` | Ghost button hover surface |
 * | `--uix-button-neutral-bg` | `var(--uix-bg-tint)` | Solid button background, neutral tone |
 * | `--uix-button-neutral-fg` | `var(--uix-text-primary)` | Solid button label, neutral tone |
 * | `--uix-button-outline-bg` | `var(--uix-bg-surface)` | Outline button background |
 * | `--uix-button-outline-border` | `var(--uix-border-subtle)` | Outline button border, rest |
 * | `--uix-button-outline-border-strong` | `var(--uix-border-strong)` | Button outline border strong |
 * | `--uix-button-outline-fg` | `var(--uix-text-primary)` | Outline button label |
 * | `--uix-button-radius` | `var(--uix-radius-control)` | Button corner radius, md |
 * | `--uix-button-font` | `var(--uix-font-ui)` | Label typeface, every size |
 * | `--uix-button-font-weight` | `var(--uix-weight-ui)` | Label weight, every size |
 * | `--uix-button-line-height` | `inherit` | Line height of a wrapped label, every size |
 * | `--uix-button-font-size` | `inherit` | Label size, md |
 * | `--uix-button-pad-x` | `var(--uix-gap-xl)` | Horizontal padding, md |
 * | `--uix-button-lg-font-size` | `var(--uix-font-size-500)` | Label size, lg |
 * | `--uix-button-lg-pad-x` | `var(--uix-gap-2xl)` | Horizontal padding, lg |
 * | `--uix-button-lg-gap` | `var(--uix-gap-sm)` | Gap between label and icon, lg |
 */
export function Button({
  variant = "solid",
  tone = "accent",
  size = "md",
  leading,
  trailing,
  loading = false,
  disabled,
  children,
  className,
  onClick,
  renderAs,
  ...rest
}: ButtonProps) {
  const busy = loading && !disabled;

  const content = (
    <>
      {loading ? (
        <span className="uix-button-spinner" aria-hidden>
          <Spinner size="sm" label="" />
        </span>
      ) : leading ? (
        <span className="uix-button-leading" aria-hidden>
          {leading}
        </span>
      ) : null}
      {children}
      {trailing && !loading ? (
        <span className="uix-button-trailing" aria-hidden>
          {trailing}
        </span>
      ) : null}
    </>
  );

  const presentation = {
    "data-variant": variant,
    "data-tone": tone,
    "data-size": size,
    "aria-busy": loading || undefined,
    "aria-disabled": busy || (renderAs && disabled) || undefined,
  } as const;

  if (renderAs) {
    // One implementation of the convention, shared with every other
    // polymorphic component. Button had its own, which is how a
    // convention ends up existing once.
    const element = renderAsElement(
      renderAs,
      "uix-button",
      {
        ...rest,
        ...presentation,
        className,
        onClick,
      },
      content,
      // A supplied link may have its own click handler. Block activation after merging.
      loading || disabled
        ? {
            ...presentation,
            ...blocked,
          }
        : undefined,
    );
    if (element) return element;
  }

  return (
    <button
      type="button"
      className={cx("uix-button", className)}
      {...presentation}
      disabled={disabled}
      onClick={busy ? blocked.onClick : onClick}
      {...rest}
    >
      {content}
    </button>
  );
}
