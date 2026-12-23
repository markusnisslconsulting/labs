import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Link, useLocation } from "react-router";
import { Button } from "@markusnisslconsulting/ui/components/Button";
import { SiteHeader } from "@markusnisslconsulting/ui/components/SiteHeader";
import { SiteBand } from "@markusnisslconsulting/ui/components/SiteBand";
import { SiteFooter } from "@markusnisslconsulting/ui/components/SiteFooter";
import { useSiteStrings } from "../i18n/SiteStrings";
import { Navigation } from "./Navigation";
import { RouteMetadata } from "./RouteMetadata";
import { catalogBySlug, storybookHref } from "../catalog";
import { directoryAt } from "../catalog/directories";
import { DirectoryNav } from "../components/DirectoryNav";

const workbench = catalogBySlug("workbench")?.renderer;
const storybookUrl =
  workbench?.type === "storybook" ? storybookHref(workbench) : "/storybook/";

export function SiteShell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const { strings, locale } = useSiteStrings();
  return (
    <div className="site-shell mn-frame" lang={locale}>
      <Navigation />
      <RouteMetadata />
      <a className="skip-link" href="#main">
        {strings.skipToContent}
      </a>
      <SiteHeader
        logo={
          <Link to="/" className="site-brand">
            <span className="site-logo" aria-hidden="true" />
            {strings.brand}
          </Link>
        }
        navigationLabel={strings.primaryNavigation}
        menuLabel={strings.menu}
        languages={null}
        action={
          <Button
            variant="outline"
            trailing={<ArrowRight aria-hidden />}
            renderAs={<a href={storybookUrl}>{strings.storybook}</a>}
          >
            {strings.storybook}
          </Button>
        }
      >
        <a href="https://github.com/markusnisslconsulting/labs">
          {strings.source}
        </a>
        <a href="https://www.markusnissl.com/blog">{strings.writing}</a>
      </SiteHeader>
      <main id="main" tabIndex={-1}>
        <noscript>
          <SiteBand spacing="compact">
            <p>{strings.javascriptRequired}</p>
          </SiteBand>
        </noscript>
        {pathname === "/" ? (
          children
        ) : (
          <SiteBand>
            {directoryAt(pathname) && <DirectoryNav />}
            {children}
          </SiteBand>
        )}
      </main>
      <SiteFooter
        identity={strings.footerDescription}
        navigationLabel={strings.footerNavigation}
      >
        <a href="https://www.markusnissl.com/">{strings.mainSite}</a>
        <a href="https://www.markusnissl.com/legal-notice">{strings.legal}</a>
        <a href="https://www.markusnissl.com/privacy-policy">
          {strings.privacy}
        </a>
      </SiteFooter>
    </div>
  );
}
