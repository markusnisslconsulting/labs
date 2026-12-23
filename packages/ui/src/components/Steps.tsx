"use client";

import type { ComponentPropsWithRef, ReactNode } from "react";

import { cx } from "../cx";
import { Heading, nextHeadingLevel, useHeadingLevel } from "../heading";
import "./Steps.css";

interface StepsOwnProps {
  /** A connected list, or columns that reflow to one on a narrow screen. */
  layout?: "list" | "columns";
  /** `plain` sets the number as 01, 02 in the code typeface, without a circle. */
  variant?: "circle" | "plain";
}
export type StepsProps = StepsOwnProps &
  Omit<ComponentPropsWithRef<"ol">, keyof StepsOwnProps>;

interface StepsItemOwnProps {
  title: ReactNode;
  children: ReactNode;
}
export type StepsItemProps = StepsItemOwnProps &
  Omit<ComponentPropsWithRef<"li">, keyof StepsItemOwnProps>;

/**
 * **Use it for** explaining how something works in a fixed order. **Reach for something else when** the reader is moving through the steps and needs to see progress (`Stepper`).
 *
 * ```tsx
 * <Steps>
 *   <Steps.Item title="Visit">We follow your team for a day.</Steps.Item>
 *   <Steps.Item title="Count">We note which rooms are used.</Steps.Item>
 * </Steps>
 * ```
 *
 * Accessibility: an ordered list, so the position is announced by the list and the visible number is hidden. Each title is a heading one level below its section.
 *
 * ### Theming
 *
 * | Token | Default | Meaning |
 * | --- | --- | --- |
 * | `--uix-steps-line` | `var(--uix-border-strong)` | Number outline and the line between steps |
 * | `--uix-steps-number-bg` | `transparent` | Fill behind the number |
 */
export function Steps({
  layout = "list",
  variant = "circle",
  className,
  ...rest
}: StepsProps) {
  return (
    // Safari drops list semantics from a list without markers.
    // eslint-disable-next-line jsx-a11y/no-redundant-roles
    <ol
      role="list"
      className={cx("uix-steps", className)}
      data-layout={layout}
      data-variant={variant}
      {...rest}
    />
  );
}

function StepsItem({ title, children, className, ...rest }: StepsItemProps) {
  return (
    <li className={cx("uix-steps-item", className)} {...rest}>
      <span className="uix-steps-number" aria-hidden="true" />
      <div>
        <Heading level={nextHeadingLevel(useHeadingLevel())}>{title}</Heading>
        <div className="uix-steps-body">{children}</div>
      </div>
    </li>
  );
}

Steps.Item = StepsItem;
