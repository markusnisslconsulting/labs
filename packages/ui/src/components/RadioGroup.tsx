"use client";

import type { ComponentPropsWithRef } from "react";
import { createContext, useContext, useId, type ReactNode } from "react";

import { cx } from "../cx";
import { useFieldMessages } from "./Field";
import "./_choice.css";
import "./_field.css";
import "./RadioGroup.css";
export interface RadioOption {
  value: string;
  /** A node: an option often needs a description under its label. */
  label: ReactNode;
  disabled?: boolean;
}

interface RadioGroupOwnProps {
  name: string;
  /** A node, because a group's legend can carry a hint or a link. */
  legend: ReactNode;
  /**
   * The convenience form. A shorthand over `RadioGroup.Option`, which is
   * what an option with a paragraph of explanation under it — the common
   * case for a shipping or plan choice — needs.
   */
  options?: RadioOption[];
  defaultValue?: string;
  value?: string;
  /** The value triple: value, defaultValue, onValueChange. */
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  /** Instruction under the group, linked with aria-describedby. */
  hint?: ReactNode;
  /** Validation message. Its presence makes the group invalid. */
  error?: ReactNode;
  /** Marks the group required, visibly and for assistive technology. */
  required?: boolean;
  children?: ReactNode;
}

const RadioContext = createContext<Pick<
  RadioGroupOwnProps,
  "name" | "value" | "defaultValue" | "disabled" | "required" | "onValueChange"
> | null>(null);

export type RadioOptionProps = Omit<
  ComponentPropsWithRef<"input">,
  "type" | "children"
> & {
  /** The option's visible content. */
  children?: ReactNode;
};

/**
 * Accepts every attribute of `<fieldset>` in addition to the props below;
 * `className` merges with the component's own class rather than
 * replacing it, and the rest land on the root element.
 */
export type RadioGroupProps = RadioGroupOwnProps &
  Omit<ComponentPropsWithRef<"fieldset">, keyof RadioGroupOwnProps>;

/**
 * **Use it for** one choice from a small set, all of it visible. **Reach for something else when** there are more than about seven options (Select).
 *
 * Radio group as a `fieldset` with a real `legend` — the platform's
 * own grouping semantics. Arrow keys move between options natively.
 *
 * Options stack. For short ones on one line, pass `RadioGroup.Option`s
 * inside a `Cluster` as the children.
 *
 * Accessibility: a real `fieldset` with a real `legend`, so the group's
 * name is announced once and each option inherits it. The platform gives
 * arrow-key navigation and the single-tab-stop behaviour for free, which
 * is why this is not a set of buttons with `aria-checked`.
 */
export function RadioGroup({
  name,
  legend,
  options,
  defaultValue,
  value,
  onValueChange,
  disabled,
  hint,
  error,
  required,
  className,
  children,
  ...rest
}: RadioGroupProps) {
  const first =
    children == null ? options?.find((option) => !option.disabled) : undefined;
  const baseId = useId();
  const { describedBy, invalid, messages } = useFieldMessages({
    hint,
    error,
    name,
    linkText: typeof legend === "string" ? legend : undefined,
    /* The first available option, when there is a list of them. With `children` the
       group does not know its options' ids, so it falls back to the
       fieldset and makes it programmatically focusable — a reader landing
       there announces the legend and the error, which is a worse arrival
       than the first radio and a much better one than nowhere. */
    focusId: first ? `${baseId}-${first.value}` : baseId,
  });

  return (
    <fieldset
      id={baseId}
      tabIndex={first ? undefined : -1}
      className={cx("uix-radiogroup", className)}
      /* A bare fieldset maps to `group`, which supports neither
         aria-required nor aria-invalid — axe rejected both. `radiogroup`
         is the role this element actually is, and it takes them. */
      role="radiogroup"
      disabled={disabled}
      /* On the fieldset, not on each radio: the requirement and the
         validation message belong to the choice, not to any one option. */
      aria-describedby={describedBy}
      aria-invalid={invalid}
      aria-required={required || undefined}
      {...rest}
    >
      <legend className="uix-legend">
        {legend}
        {required ? (
          <>
            {" "}
            <span className="uix-field-required" aria-hidden>
              *
            </span>
          </>
        ) : null}
      </legend>
      <RadioContext.Provider
        value={{ name, value, defaultValue, disabled, required, onValueChange }}
      >
        {children ??
          options?.map((option) => (
            <RadioOptionPart
              key={option.value}
              id={`${baseId}-${option.value}`}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </RadioOptionPart>
          ))}
      </RadioContext.Provider>
      {messages}
    </fieldset>
  );
}

/**
 * One radio and its label, as one target.
 *
 * The label wraps the input rather than pointing at it with `htmlFor`
 * alone, so the whole row is clickable — and the children are a node, so
 * an option can carry a paragraph of explanation, which is the case a
 * `label: string` list could not express at all.
 */
function RadioOptionPart({
  className,
  children,
  name,
  disabled,
  required,
  onChange,
  checked,
  defaultChecked,
  ...rest
}: RadioOptionProps) {
  const group = useContext(RadioContext);
  const option = String(rest.value ?? "on");
  const selected =
    group?.value === undefined ? checked : group.value === option;
  return (
    <label className={cx("uix-check", className)}>
      <input
        type="radio"
        className="uix-radio-input"
        {...rest}
        name={group?.name ?? name}
        disabled={group?.disabled || disabled}
        /* The browser checks a radio, not the fieldset around it. */
        required={group?.required || required}
        checked={selected}
        defaultChecked={
          selected !== undefined
            ? undefined
            : group?.defaultValue === undefined
              ? defaultChecked
              : group.defaultValue === option
        }
        onChange={(event) => {
          onChange?.(event);
          if (!event.defaultPrevented)
            group?.onValueChange?.(event.currentTarget.value);
        }}
      />
      <span className="uix-radio-dot" aria-hidden />
      <span className="uix-check-label">{children}</span>
    </label>
  );
}

RadioGroup.Option = RadioOptionPart;
