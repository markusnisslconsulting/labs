import type { ComponentPropsWithRef, ReactNode } from "react";
import { cx } from "../cx";
import { Cluster } from "./Cluster";
import { SiteBand } from "./SiteBand";
import "./SiteFooter.css";

interface SiteFooterOwnProps {
  identity: ReactNode;
  navigationLabel: string;
  children: ReactNode;
}
export type SiteFooterProps = SiteFooterOwnProps &
  Omit<ComponentPropsWithRef<"footer">, keyof SiteFooterOwnProps>;

/**
 * **Use it for** closing site links and a publisher credit outside main. **Reach for something else when** actions belong to a single Card.
 *
 * Accessibility: Place the content information landmark outside main and give its navigation a distinct name.
 *
 * ### Theming
 *
 * | Token | Default | Meaning |
 * | --- | --- | --- |
 * | `--uix-siteband-gutter` | `clamp(var(--uix-gap-lg), 5%, 4rem)` | Distance between the content and the band's edge |
 * | `--uix-siteband-compact-pad-y` | `var(--uix-gap-md)` | Padding above and below the content of a compact band |
 * | `--uix-measure-app` | `80rem` | Widest the content grows, gutters included |
 */
export function SiteFooter({
  identity,
  navigationLabel,
  children,
  className,
  ...rest
}: SiteFooterProps) {
  return (
    <footer className={cx("uix-site-footer", className)} {...rest}>
      <SiteBand surface="navy" spacing="compact">
        <Cluster justify="between" gap="xl">
          <span>{identity}</span>
          <nav aria-label={navigationLabel}>
            <Cluster gap="xl">{children}</Cluster>
          </nav>
        </Cluster>
      </SiteBand>
    </footer>
  );
}
