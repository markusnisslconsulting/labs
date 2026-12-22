"use client";

import { ArrowRight } from "lucide-react";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { cx } from "../cx";
import { Card } from "./Card";
import { Heading, nextHeadingLevel, useHeadingLevel } from "../heading";
import "./ServiceCard.css";

interface ServiceCardOwnProps {
  title: ReactNode;
  href: string;
  index?: ReactNode;
  action: ReactNode;
  children: ReactNode;
}
export type ServiceCardProps = ServiceCardOwnProps &
  Omit<ComponentPropsWithRef<"article">, keyof ServiceCardOwnProps>;

/**
 * **Use it for** a numbered service summary in Columns. **Reach for something else when** a Card has several destinations. Give the action a distinct name.
 *
 * Accessibility: Give each link a distinct destination name. The decorative index is hidden.
 *
 * ### Theming
 *
 * | Token | Default | Meaning |
 * | --- | --- | --- |
 * | `--uix-service-card-accent` | `var(--uix-accent)` | Action link on hover and focus, and its arrow |
 */
export function ServiceCard({
  title,
  href,
  index,
  action,
  children,
  className,
  ...rest
}: ServiceCardProps) {
  return (
    <Card className={cx("uix-service-card", className)} {...rest}>
      <Card.Body>
        {index && <span aria-hidden="true">{index}</span>}
        <Heading level={nextHeadingLevel(useHeadingLevel())}>{title}</Heading>
        <div>{children}</div>
        <a href={href}>
          {action} <ArrowRight size={18} aria-hidden="true" />
        </a>
      </Card.Body>
    </Card>
  );
}
