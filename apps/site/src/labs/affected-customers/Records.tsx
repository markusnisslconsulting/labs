import type { ReactNode } from "react";
import { Cluster } from "@markusnisslconsulting/ui/components/Cluster";

/** A list with one entry per customer, document or link. */
export function Records({
  items,
}: {
  items: Array<{
    id: string;
    title?: string;
    badge?: ReactNode;
    detail: ReactNode;
  }>;
}) {
  return (
    <ul className="plain-list record-list">
      {items.map(({ id, title, badge, detail }) => (
        <li key={id}>
          {title && (
            <Cluster gap="sm" justify="between">
              <strong>{title}</strong>
              {badge}
            </Cluster>
          )}
          <span>{detail}</span>
        </li>
      ))}
    </ul>
  );
}
