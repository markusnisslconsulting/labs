"use client";

import type { ComponentPropsWithRef, ReactNode } from "react";
import { cx } from "../cx";
import { Badge } from "./Badge";
import { Heading, nextHeadingLevel, useHeadingLevel } from "../heading";
import { Stack } from "./Stack";
import "./PracticeCase.css";

interface PracticeCaseOwnProps {
  title: ReactNode;
  eyebrow: ReactNode;
  /** Localized terms for the situation, finding and approach. */
  labels: { situation: ReactNode; finding: ReactNode; approach: ReactNode };
  situation: ReactNode;
  finding: ReactNode;
  /** How the team addressed the finding. */
  children: ReactNode;
}
export type PracticeCaseProps = PracticeCaseOwnProps &
  Omit<ComponentPropsWithRef<"article">, keyof PracticeCaseOwnProps>;

/**
 * **Use it for** a short case with a finding and an approach. **Reach for something else when** the reader should follow an ArticleCard to a full report.
 *
 * Accessibility: The terms and descriptions are read in sequence. Supply a distinct heading.
 *
 * ### Theming
 *
 * | Token | Default | Meaning |
 * | --- | --- | --- |
 * | `--uix-practice-case-mark` | `var(--uix-accent)` | Short rule before the eyebrow |
 */
export function PracticeCase({
  title,
  eyebrow,
  labels,
  situation,
  finding,
  children,
  className,
  ...rest
}: PracticeCaseProps) {
  return (
    <article className={cx("uix-practice-case", className)} {...rest}>
      <Stack gap="sm">
        <Badge tone="eyebrow">{eyebrow}</Badge>
        <Heading level={nextHeadingLevel(useHeadingLevel())}>{title}</Heading>
      </Stack>
      <dl>
        <dt>{labels.situation}</dt>
        <dd>{situation}</dd>
        <dt>{labels.finding}</dt>
        <dd>{finding}</dd>
        <dt>{labels.approach}</dt>
        <dd>{children}</dd>
      </dl>
    </article>
  );
}
