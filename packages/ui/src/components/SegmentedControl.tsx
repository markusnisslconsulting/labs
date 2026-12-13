"use client";

import type { ReactNode, ComponentPropsWithRef } from "react";

import { createContext, useContext, useState } from "react";

import { cx } from "../cx";
import "./SegmentedControl.css";
export interface SegmentedOption {
  value: string;
  label: ReactNode;
  /** Renders the option present but not selectable. */
  disabled?: boolean;
}

interface SegmentedControlOwnProps {
  /** The group's accessible name. */
  label: string;
  /**
   * The convenience form. A shorthand over `SegmentedControl.Option`,
   * which is what an option carrying an icon and a count, or a divider
   * between two sets, needs.
   */
  options?: SegmentedOption[];
  value?: string;
  /** The uncontrolled half of the triple, which was simply missing. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  children?: ReactNode;
}

const Selection = createContext<{
  value: string | undefined;
  choose: (value: string) => void;
} | null>(null);

export type SegmentedOptionProps = ComponentPropsWithRef<"button"> & {
  /** A string value connects this button to the nearest SegmentedControl. */
  value?: ComponentPropsWithRef<"button">["value"];
  /** Explicit state takes precedence over the parent selection. */
  selected?: boolean;
};

/**
 * Accepts every attribute of `<div>` in addition to the props below;
 * `className` merges with the component's own class rather than
 * replacing it, and the rest land on the root element.
 */
export type SegmentedControlProps = SegmentedControlOwnProps &
  Omit<ComponentPropsWithRef<"div">, keyof SegmentedControlOwnProps>;

/**
 * **Use it for** switching between a few views of the same data. **Reach for something else when** the options are separate content sections (Tabs).
 *
 * Exclusive single choice, visible at a glance.
 *
 * ### Theming
 *
 * Override slots for this component. None is declared: each is
 * referenced with its semantic default inline, so a slot costs
 * nothing until something fills it. Set one on any ancestor.
 *
 * | Token | Default | Meaning |
 * | --- | --- | --- |
 * | `--uix-segment-on-bg` | `var(--uix-bg-raised)` | Fill of the selected segment |
 *
 * Accessibility: `role="group"` with `aria-label`; each option is a
 * native button with `aria-pressed`, so state reaches assistive
 * technology without a hidden radio hack.
 *
 * Performance: one state, one re-render of the control.
 */
export function SegmentedControl({
  label,
  options,
  value,
  defaultValue,
  onValueChange,
  className,
  children,
  ...rest
}: SegmentedControlProps) {
  // Controlled when `value` is given, uncontrolled otherwise. It used to
  // be controlled-only, so every caller had to hold the state even when
  // nothing else needed it.
  const isControlled = value !== undefined;
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const selected = isControlled ? value : uncontrolled;

  return (
    <div
      className={cx("uix-segmented", className)}
      role="group"
      aria-label={label}
      {...rest}
    >
      <Selection.Provider
        value={{
          value: selected,
          choose(next) {
            if (!isControlled) setUncontrolled(next);
            onValueChange?.(next);
          },
        }}
      >
        {children ??
          options?.map((option) => (
            <Option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </Option>
          ))}
      </Selection.Provider>
    </div>
  );
}

/**
 * One option. A native button with `aria-pressed`, so the state reaches
 * assistive technology without a hidden radio hack.
 */
function Option({
  selected,
  className,
  value,
  onClick,
  ...rest
}: SegmentedOptionProps) {
  const group = useContext(Selection);
  const linked = group && typeof value === "string";
  return (
    <button
      type="button"
      className={cx("uix-segment", className)}
      value={value}
      aria-pressed={selected ?? (linked ? group.value === value : undefined)}
      onClick={(event) => {
        onClick?.(event);
        if (linked && !event.defaultPrevented) group.choose(value);
      }}
      {...rest}
    />
  );
}

SegmentedControl.Option = Option;
