"use client";

import type { ComponentPropsWithRef, ReactNode } from "react";
import { cx } from "../cx";
import { Card } from "./Card";
import { Heading, nextHeadingLevel, useHeadingLevel } from "../heading";
import { renderAsElement, type Renderable } from "../renderAs";
import { Stack } from "./Stack";
import "./ArticleCard.css";

interface ArticleCardOwnProps {
  title: ReactNode;
  /** The link's address. Leave it out when `renderLink` carries its own. */
  href?: string;
  /** A router link to render instead of an anchor: `<Link to="/x" />`. */
  renderLink?: Renderable;
  meta: ReactNode;
  /** Optional cover artwork. */
  cover?: ReactNode;
  variant?: "standard" | "featured" | "list";
  /**
   * Lines up cover, meta, title and summary with the cards beside it. For
   * `standard` cards that are direct children of a grid. The grid's row gap
   * also falls between those four, so set it to 0 and space the cards with
   * margins.
   */
  alignRows?: boolean;
  children: ReactNode;
}
export type ArticleCardProps = ArticleCardOwnProps &
  Omit<ComponentPropsWithRef<"article">, keyof ArticleCardOwnProps>;

/**
 * **Use it for** an article teaser with a linked heading and publication details. **Reach for something else when** a service needs a separate action. List rows omit the cover.
 *
 * Accessibility: The title names the link. Supply meaningful alternative text for informative covers.
 *
 * ### Theming
 *
 * | Token | Default | Meaning |
 * | --- | --- | --- |
 * | `--uix-article-card-accent` | `var(--uix-accent)` | Title link on hover and focus, and any icon in it |
 * | `--uix-article-card-title-font-size` | `var(--uix-text-heading)` | Title size. `featured` sets it to `--uix-text-display` |
 * | `--uix-article-card-gap` | `var(--uix-gap-sm)` | Gap between meta, title and summary |
 *
 * The card sets `--uix-card-media-ratio` to `20 / 9`, and `featured` and
 * `list` set `--uix-card-pad-x` to `--uix-gap-sm`. Override these and the
 * `featured` title size on the card itself, not on an ancestor.
 */
export function ArticleCard({
  title,
  href,
  renderLink,
  meta,
  cover,
  variant = "standard",
  alignRows = false,
  children,
  className,
  ...rest
}: ArticleCardProps) {
  return (
    <Card
      className={cx("uix-article-card", className)}
      data-variant={variant}
      data-align-rows={(alignRows && variant === "standard") || undefined}
      {...rest}
    >
      {cover && variant !== "list" && <Card.Media>{cover}</Card.Media>}
      <Card.Body>
        <Stack gap="sm">
          <div>{meta}</div>
          <Heading level={nextHeadingLevel(useHeadingLevel())}>
            {renderAsElement(renderLink, "", {}, title) ?? (
              <a href={href}>{title}</a>
            )}
          </Heading>
          <div>{children}</div>
        </Stack>
      </Card.Body>
    </Card>
  );
}
