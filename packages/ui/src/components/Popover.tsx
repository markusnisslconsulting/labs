"use client";

import { usePortalAppearance } from "../usePortalAppearance";

import type { ComponentPropsWithRef, ReactNode } from "react";
import { Popover as BasePopover } from "@base-ui-components/react/popover";

import { cxState } from "../cx";
import { useStrings } from "../i18n";
import "./_positioner.css";
import "./Button.css";
import "./Popover.css";
interface PopoverOwnProps {
  /** The trigger's content. A node, so it can carry an icon or a count. */
  trigger: ReactNode;
  title?: ReactNode;
  children: ReactNode;
  /**
   * Whether the popup is open. Controlled; pair it with `onOpenChange`.
   *
   * Missing for the same reason it was missing on Menu: `<Root>` was
   * rendered with no props, so a form inside a popover could not close it
   * on save, and the component's only picture in the catalogue was the
   * button that opens it.
   */
  open?: boolean;
  /** Open on mount, then uncontrolled. */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Which side of the trigger the popup prefers. */
  side?: "top" | "bottom" | "left" | "right";
  /** How the popup lines up with the trigger along that side. */
  align?: "start" | "center" | "end";
}

/**
 * Extra props land on the trigger, the only part that sits in the page
 * layout; the popup is positioned in a portal.
 */
export type PopoverProps = PopoverOwnProps &
  Omit<
    ComponentPropsWithRef<typeof BasePopover.Trigger>,
    keyof PopoverOwnProps
  >;

/**
 * **Use it for** detail or a small form without blocking the page. **Reach for something else when** the task must be completed first (Dialog).
 *
 * A non-modal floating container (details, forms, filters) on Base
 * UI's popover: focus moves into it, Escape closes it, the
 * trigger gets `aria-expanded`/`aria-haspopup`, and positioning flips
 * at viewport edges.
 *
 * Performance: the popup mounts lazily on first open.
 *
 * Accessibility: Base UI wires the trigger's `aria-haspopup` and
 * `aria-expanded`, moves focus into the popup, closes it
 * on Escape and returns focus to the trigger. The popup is
 * labelled by its title when there is one. It is non-modal: the page
 * behind stays readable, which is the difference from Dialog.
 */
export function Popover({
  trigger,
  title,
  children,
  className,
  open,
  defaultOpen,
  onOpenChange,
  side,
  align = "end",
  ...rest
}: PopoverProps) {
  const appearance = usePortalAppearance();
  const strings = useStrings();

  return (
    <BasePopover.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
    >
      <BasePopover.Trigger
        className={cxState("uix-button", className)}
        data-variant="outline"
        data-tone="neutral"
        data-size="md"
        aria-haspopup="dialog"
        {...rest}
      >
        {trigger}
      </BasePopover.Trigger>
      {appearance.anchor}
      <BasePopover.Portal {...appearance.props}>
        <BasePopover.Positioner
          className="uix-menu-positioner"
          sideOffset={6}
          side={side}
          align={align}
        >
          <BasePopover.Popup className="uix-popover">
            {title ? (
              <BasePopover.Title className="uix-popover-title">
                {title}
              </BasePopover.Title>
            ) : null}
            {/* Rendered as a div, not the <p> Base UI defaults to. Any
                popover body with structure in it — a paragraph, a list, a
                small form — produced <p> inside <p>, which React reports
                as a hydration error and the parser silently repairs into
                two siblings. The aria-describedby association is what
                Description is for and it survives the swap. */}
            <BasePopover.Description
              className="uix-popover-body"
              render={<div />}
            >
              {children}
            </BasePopover.Description>
            <div className="uix-popover-footer">
              <BasePopover.Close
                className="uix-button"
                data-variant="outline"
                data-tone="neutral"
                data-size="sm"
              >
                {strings.close}
              </BasePopover.Close>
            </div>
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  );
}
