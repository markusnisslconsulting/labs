import type { ReactNode, ComponentPropsWithRef } from "react";

import { cx } from "../cx";
import { renderAsElement, type Renderable } from "../renderAs";
import "./Panel.css";
export interface PanelHeaderProps extends ComponentPropsWithRef<"div"> {
  /** Trailing controls wrap below the heading on narrow screens. */
  actions?: ReactNode;
  children: ReactNode;
}

export interface PanelBodyProps extends ComponentPropsWithRef<"div"> {
  children: ReactNode;
}

interface PanelOwnProps {
  /**
   * Render as a different element, keeping every style and behaviour.
   * `renderAs={<a href="/pricing" />}` — the same convention Base UI
   * uses, so the library has one mental model for polymorphism.
   */
  renderAs?: Renderable;

  /** Uppercase kicker; also the section's accessible name. */
  label?: string;
  /** Compose richer headers with Panel.Header and Panel.Body. */
  children: ReactNode;
}

/**
 * Accepts every attribute of `<section>` in addition to the props below;
 * `className` merges with the component's own class rather than
 * replacing it, and the rest land on the root element.
 */
export type PanelProps = PanelOwnProps &
  Omit<ComponentPropsWithRef<"section">, keyof PanelOwnProps>;

function PanelHeaderBase({
  children,
  actions,
  className,
  ...rest
}: PanelHeaderProps) {
  return (
    <div className={cx("uix-panel-header", className)} {...rest}>
      {children}
      {actions}
    </div>
  );
}

function PanelBodyBase({ children, className, ...rest }: PanelBodyProps) {
  return (
    <div className={cx("uix-panel-body", className)} {...rest}>
      {children}
    </div>
  );
}

/**
 * **Use it for** a titled region of this page. **Reach for something else when** the surface summarises something that lives elsewhere (Card).
 *
 * For a short label, pass `label`. For a heading and controls, compose
 * `Panel.Header` and `Panel.Body`. Both slots forward native attributes and refs.
 *
 * Accessibility: `label` names the section (aria-label). For richer
 * content, give the heading in `Panel.Header` an id and pass it to
 * `aria-labelledby` on Panel. Place controls in `actions` outside the heading.
 *
 * ### Theming
 *
 * | Token | Default | Meaning |
 * | --- | --- | --- |
 * | `--uix-panel-accent` | `var(--uix-accent)` | Panel label dot |
 * | `--uix-panel-bg` | `var(--uix-bg-surface)` | Panel background |
 * | `--uix-panel-border` | `var(--uix-border-subtle)` | Panel border |
 * | `--uix-panel-pad-x` | `var(--uix-gap-xl)` | Panel horizontal padding, density-aware |
 * | `--uix-panel-pad-y` | `calc(var(--uix-gap-lg) + var(--uix-gap-xs))` | Panel vertical padding, density-aware |
 * | `--uix-panel-radius` | `var(--uix-radius-container)` | Panel corner radius |
 */
export function Panel({
  label,
  children,
  className,
  renderAs,
  ...rest
}: PanelProps) {
  const content = (
    <>
      {label ? <p className="uix-panel-label">{label}</p> : null}
      {children}
    </>
  );
  const props = { "aria-label": label, ...rest, className };

  return (
    renderAsElement(renderAs, "uix-panel", props, content) ?? (
      <section
        className={cx("uix-panel", className)}
        aria-label={label}
        {...rest}
      >
        {content}
      </section>
    )
  );
}

Panel.Header = PanelHeaderBase;
Panel.Body = PanelBodyBase;
