import { Plus } from "lucide-react";
import type { ComponentPropsWithRef, ReactNode } from "react";

import { cx } from "../cx";
import "./QuestionList.css";

export type QuestionListProps = ComponentPropsWithRef<"div">;

interface QuestionListItemOwnProps {
  question: ReactNode;
  /** The answer. */
  children: ReactNode;
}
/** An `id` lets a link point at one question, `open` starts it open. */
export type QuestionListItemProps = QuestionListItemOwnProps &
  Omit<ComponentPropsWithRef<"details">, keyof QuestionListItemOwnProps>;

/**
 * **Use it for** questions and answers on a published page. **Reach for something else when** an application controls which section is open (`Accordion`).
 *
 * Built on native `details`, so every answer is in the server-rendered HTML and opens without JavaScript. `Accordion` leaves closed panels out of the page.
 *
 * ```tsx
 * <QuestionList>
 *   <QuestionList.Item question="Who should join?">
 *     Someone who works in the office every day.
 *   </QuestionList.Item>
 * </QuestionList>
 * ```
 *
 * Accessibility: the browser announces each question as a disclosure with its state. Enter and Space toggle it.
 *
 * ### Theming
 *
 * | Token | Default | Meaning |
 * | --- | --- | --- |
 * | `--uix-question-list-accent` | `var(--uix-accent)` | Question on hover and focus, and the mark of an open one |
 * | `--uix-question-list-pad-y` | `var(--uix-gap-md)` | Padding above and below each question |
 */
export function QuestionList({ className, ...rest }: QuestionListProps) {
  return <div className={cx("uix-question-list", className)} {...rest} />;
}

function QuestionListItem({
  question,
  children,
  className,
  ...rest
}: QuestionListItemProps) {
  return (
    <details className={cx("uix-question-list-item", className)} {...rest}>
      <summary>
        <span>{question}</span>
        <Plus size={20} aria-hidden="true" />
      </summary>
      <div className="uix-question-list-answer">{children}</div>
    </details>
  );
}

QuestionList.Item = QuestionListItem;
