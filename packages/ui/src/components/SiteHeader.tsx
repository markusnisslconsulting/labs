"use client";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { cx } from "../cx";
import { Cluster } from "./Cluster";
import { SiteBand } from "./SiteBand";
import { Stack } from "./Stack";
import "./SiteHeader.css";

interface SiteHeaderOwnProps {
  /** Home link with a wordmark or an image with alternative text. */
  logo: ReactNode;
  languages: ReactNode;
  action: ReactNode;
  menuLabel: ReactNode;
  navigationLabel: string;
  /** Primary links, shared by the inline and disclosure layouts. */
  children: ReactNode;
}
export type SiteHeaderProps = SiteHeaderOwnProps &
  Omit<ComponentPropsWithRef<"header">, keyof SiteHeaderOwnProps>;

/**
 * **Use it for** a site banner with language links and a primary action. **Reach for something else when** a workspace needs AppShell. Supply links without fixed IDs. Place outside main.
 *
 * Accessibility: Label the primary navigation and the language links. Escape closes the mobile disclosure and returns focus to its summary.
 */
export function SiteHeader({
  logo,
  languages,
  action,
  menuLabel,
  navigationLabel,
  children,
  className,
  ...rest
}: SiteHeaderProps) {
  return (
    <header className={cx("uix-site-header", className)} {...rest}>
      <SiteBand surface="navy" spacing="compact">
        <Cluster justify="between" gap="lg">
          <div className="uix-wordmark">{logo}</div>
          <nav aria-label={navigationLabel} className="uix-wide-nav">
            <Cluster gap="xl">{children}</Cluster>
          </nav>
          <Cluster className="uix-header-tools" gap="lg">
            {languages}
            {action}
            <details
              className="uix-mobile-nav"
              onKeyDownCapture={(event) => {
                if (event.key === "Escape") {
                  event.currentTarget.open = false;
                  event.currentTarget.querySelector("summary")?.focus();
                }
              }}
            >
              {/* Storybook's simulated Tab skips summary without an explicit tab stop. */}
              <summary tabIndex={0}>
                <span className="uix-visually-hidden">{menuLabel}</span>
                <Menu aria-hidden />
                <X aria-hidden />
              </summary>
              <nav
                aria-label={navigationLabel}
                onClickCapture={(event) => {
                  if (
                    event.target instanceof Element &&
                    event.target.closest("a")
                  )
                    event.currentTarget
                      .closest("details")
                      ?.removeAttribute("open");
                }}
              >
                <Stack>{children}</Stack>
              </nav>
            </details>
          </Cluster>
        </Cluster>
      </SiteBand>
    </header>
  );
}
