import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { Button } from "@markusnisslconsulting/ui/components/Button";
import { Badge } from "@markusnisslconsulting/ui/components/Badge";
import { Card } from "@markusnisslconsulting/ui/components/Card";
import { Chip } from "@markusnisslconsulting/ui/components/Chip";
import { Cluster } from "@markusnisslconsulting/ui/components/Cluster";
import { Stack } from "@markusnisslconsulting/ui/components/Stack";
import type { CatalogEntry } from "../catalog/schema";
import { localize } from "../catalog/localize";
import { entryExecutions } from "../catalog/filters";
import { useSiteStrings } from "../i18n/SiteStrings";

export function LabCard({
  entry,
  returnTo,
  showMetadata,
}: {
  entry: CatalogEntry;
  returnTo: string;
  showMetadata: boolean;
}) {
  const { strings, locale } = useSiteStrings();
  const href = `/${entry.slug}`;
  const article = entry.resources.find(
    (resource) => resource.kind === "article",
  );
  const state = { catalogReturn: returnTo };
  return (
    <Card className="lab-card mn-card">
      <Card.Body className="lab-card-content">
        <Stack gap="md">
          {showMetadata && (
            <Cluster gap="xs">
              {entryExecutions(entry).map((mode) => (
                <Badge key={mode}>{strings.execution[mode]}</Badge>
              ))}
            </Cluster>
          )}
          <h2 className="lab-card-title mn-card-title">
            <Link id={`catalog-${entry.slug}`} to={href} state={state}>
              {localize(entry.title, locale)}
            </Link>
          </h2>
        </Stack>

        <Stack gap="lg">
          <p className="lab-card-summary mn-copy">
            {localize(entry.summary, locale)}
          </p>
          {showMetadata && (
            <Cluster
              gap="xs"
              renderAs={<ul />}
              className="plain-list"
              aria-label={strings.tags}
            >
              {entry.tags.map((tag) => (
                <li key={tag}>
                  <Chip>{tag}</Chip>
                </li>
              ))}
            </Cluster>
          )}
        </Stack>

        <Cluster gap="md" className="lab-card-actions">
          <Button
            size="sm"
            renderAs={
              <Link id={`catalog-open-${entry.slug}`} to={href} state={state} />
            }
          >
            {entry.kind === "demo" ? strings.openDemo : strings.openLab}
          </Button>
          {article ? (
            <a
              className="external-link"
              href={article.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {strings.readArticle}
              <ArrowUpRight aria-hidden />
            </a>
          ) : null}
        </Cluster>
      </Card.Body>
    </Card>
  );
}
