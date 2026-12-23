import type { ReactNode } from "react";
import { Stack } from "@markusnisslconsulting/ui/components/Stack";
import "./DemoFrame.css";

export function DemoFrame({
  intro,
  children,
  brand,
  section,
}: {
  intro: string;
  children: ReactNode;
  brand: string;
  section: string;
}) {
  return (
    <Stack className="lab-demo" gap="xl">
      <p className="demo-intro">{intro}</p>
      <div className="demo-window">
        <div className="demo-bar">
          <strong className="site-brand">
            <span className="site-logo" aria-hidden="true" />
            {brand}
          </strong>
          <span>{section}</span>
        </div>
        <div className="demo-workspace">{children}</div>
      </div>
    </Stack>
  );
}
