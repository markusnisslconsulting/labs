import type { ComponentPropsWithRef, ReactNode } from "react";

import { cx } from "../cx";
import "./Card.css";

export type CardProps = ComponentPropsWithRef<"article">;
export type CardSlotProps = ComponentPropsWithRef<"div">;

export interface CardHeaderProps extends CardSlotProps {
  /** Trailing controls wrap below the heading on narrow screens. */
  actions?: ReactNode;
}

export interface CardMediaProps extends ComponentPropsWithRef<"div"> {
  /**
   * The box the image is fitted into, as a CSS `aspect-ratio`.
   *
   * Defaults to `16 / 9`, and the default is the point of the slot. Cards
   * are laid out in grids, and a grid of cards whose images keep their own
   * intrinsic ratios has a ragged row of headers: every card starts its
   * title at a different height. Fixing the box and cropping to it is the
   * only way the titles line up.
   *
   * Cropping is a real cost, paid here rather than hidden: a portrait
   * photograph in a 16/9 box loses its top and bottom. Pass the ratio the
   * pictures actually have when they all have one, and set
   * `object-position` on the image when the subject is not centred.
   */
  ratio?: number | string;
}
/**
 * **Use it for** a summary that links somewhere else. **Reach for something else when** the surface is a section of this page (Panel).
 *
 * Use `Card.Media` for an optional banner, then `Card.Header`,
 * `Card.Body` and `Card.Footer` in reading order. Place a status badge or
 * controls beside the title with the header’s `actions` prop.
 *
 * Accessibility: name the article with `aria-labelledby` pointing to the
 * heading in `Card.Header`. Keep controls outside that heading. Every slot
 * forwards native attributes and refs.
 *
 * ### Theming
 *
 * | Token | Default | Meaning |
 * | --- | --- | --- |
 * | `--uix-card-media-ratio` | `16 / 9` | Box a card's banner image is cropped to |
 * | `--uix-card-pad-x` | `var(--uix-gap-xl)` | Horizontal padding of header, body and footer |
 * | `--uix-card-pad-y` | `var(--uix-gap-xl)` | Vertical padding of the body |
 * | `--uix-panel-bg` | `var(--uix-bg-surface)` | Background, shared with Panel |
 * | `--uix-panel-border` | `var(--uix-border-subtle)` | Border, shared with Panel |
 * | `--uix-panel-radius` | `var(--uix-radius-container)` | Corner radius, shared with Panel |
 *
 * The ratio is a slot as well as a prop because a brand usually wants one
 * answer for every card, and setting it per card is how a grid of cards
 * ends up with its titles out of line. `Card.Media`'s `ratio` prop sets
 * `aspect-ratio` inline, so the prop wins where both are set.
 */
export function Card({ children, className, ...rest }: CardProps) {
  return (
    <article className={cx("uix-card", className)} {...rest}>
      {children}
    </article>
  );
}

function HeaderBase({
  children,
  actions,
  className,
  ...rest
}: CardHeaderProps) {
  return (
    <div
      className={cx("uix-card-header", className)}
      data-actions={actions != null && actions !== false ? "" : undefined}
      {...rest}
    >
      {children}
      {actions}
    </div>
  );
}

function BodyBase({ children, className, ...rest }: CardSlotProps) {
  return (
    <div className={cx("uix-card-body", className)} {...rest}>
      {children}
    </div>
  );
}

function FooterBase({ children, className, ...rest }: CardSlotProps) {
  return (
    <div className={cx("uix-card-footer", className)} {...rest}>
      {children}
    </div>
  );
}

/**
 * A banner image, edge to edge.
 *
 * Sizes the box, not the picture: the child image is stretched to fill and
 * cropped, so the caller's job is the `alt` text and nothing else. That is
 * the one thing this cannot do for them — whether a card's photograph is
 * information or decoration is a question about the page, and an empty
 * `alt` on a meaningful image is as wrong as a described decorative one.
 *
 * Put it first for a header image or last for a footer image. It carries no
 * divider of its own: the header below already draws one, and above a
 * bottom-placed media the footer draws it.
 */
function MediaBase({
  children,
  className,
  ratio,
  style,
  ...rest
}: CardMediaProps) {
  return (
    <div
      className={cx("uix-card-media", className)}
      style={ratio === undefined ? style : { aspectRatio: ratio, ...style }}
      {...rest}
    >
      {children}
    </div>
  );
}

Card.Media = MediaBase;
Card.Header = HeaderBase;
Card.Body = BodyBase;
Card.Footer = FooterBase;
