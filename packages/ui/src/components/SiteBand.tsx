import type { ComponentPropsWithRef, ReactNode } from "react";
import { cx } from "../cx";
import { Container } from "./Container";
import "./SiteBand.css";

interface SiteBandOwnProps {
  surface?: "paper" | "white" | "tint" | "navy" | "field";
  spacing?: "section" | "compact";
  children: ReactNode;
}
export type SiteBandProps = SiteBandOwnProps &
  Omit<ComponentPropsWithRef<"div">, keyof SiteBandOwnProps>;

/**
 * **Use it for** a full-width background around a measured Container. **Reach for something else when** a bare Container is enough. Navy establishes a dark colour scheme for nested controls. White and paper follow the reader's theme.
 *
 * Accessibility: The wrapper is silent. Provide a heading inside each named section.
 */
export function SiteBand({
  surface = "paper",
  spacing = "section",
  children,
  className,
  ...rest
}: SiteBandProps) {
  return (
    <div
      className={cx("uix-site-band", className)}
      data-uix-surface={surface}
      data-spacing={spacing}
      {...rest}
    >
      <Container>{children}</Container>
    </div>
  );
}
