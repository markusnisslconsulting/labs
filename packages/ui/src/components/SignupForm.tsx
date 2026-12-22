"use client";

import { useId, type ComponentPropsWithRef, type ReactNode } from "react";

import { cx } from "../cx";
import { Button } from "./Button";
import { TextField } from "./TextField";
import "./SignupForm.css";

interface SignupFormOwnProps {
  /** Names the email field for assistive technology. */
  label: ReactNode;
  /** The submit button's text. */
  action: ReactNode;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  /** Blocks a second submission while the first one is being sent. */
  busy?: boolean;
  /** Marks the address as the problem that `status` describes. */
  invalid?: boolean;
  /** The outcome, announced when it changes. */
  status?: ReactNode;
  /** Further choices and the consent text, below the status. */
  children?: ReactNode;
}

export type SignupFormProps = SignupFormOwnProps &
  Omit<ComponentPropsWithRef<"form">, keyof SignupFormOwnProps>;

/**
 * **Use it for** asking for one email address. **Reach for something else when** there are several fields to validate (`Form`).
 *
 * The caller owns validation, the request and the consent text. The browser's own validation bubbles are off, so an invalid address needs `invalid` and `status`.
 *
 * Accessibility: `status` is a polite live region and describes the field while it is invalid. The field stays focusable while busy.
 */
export function SignupForm({
  label,
  action,
  value,
  defaultValue,
  onValueChange,
  placeholder,
  busy = false,
  invalid = false,
  status,
  children,
  className,
  ...rest
}: SignupFormProps) {
  const statusId = useId();
  return (
    <form
      className={cx("uix-signup-form", className)}
      noValidate
      aria-busy={busy || undefined}
      {...rest}
    >
      <div className="uix-signup-form-row">
        <TextField
          label={label}
          hideLabel
          required
          name="email"
          type="email"
          autoComplete="email"
          placeholder={placeholder}
          value={value}
          defaultValue={defaultValue}
          onChange={(event) => onValueChange?.(event.target.value)}
          readOnly={busy}
          aria-invalid={invalid || undefined}
          aria-describedby={invalid ? statusId : undefined}
        />
        <Button type="submit" loading={busy}>
          {action}
        </Button>
      </div>
      <p id={statusId} role="status" className="uix-signup-form-status">
        {status}
      </p>
      {children}
    </form>
  );
}
