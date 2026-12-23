import { useRef } from "react";
import { useLocation, useSearchParams } from "react-router";
import { Button } from "@markusnisslconsulting/ui/components/Button";
import { Chip } from "@markusnisslconsulting/ui/components/Chip";
import { Cluster } from "@markusnisslconsulting/ui/components/Cluster";
import { Columns } from "@markusnisslconsulting/ui/components/Columns";
import { EmptyState } from "@markusnisslconsulting/ui/components/EmptyState";
import { PageHeader } from "@markusnisslconsulting/ui/components/PageHeader";
import { SearchInput } from "@markusnisslconsulting/ui/components/SearchInput";
import { Select } from "@markusnisslconsulting/ui/components/Select";
import { SiteBand } from "@markusnisslconsulting/ui/components/SiteBand";
import { Stack } from "@markusnisslconsulting/ui/components/Stack";
import { catalog } from "../catalog";
import {
  executionModes,
  filterCatalog,
  readFilters,
  updateFilter,
} from "../catalog/filters";
import { LabCard } from "../components/LabCard";
import { useSiteStrings } from "../i18n/SiteStrings";
import { useHydrated } from "../hydration";

export function CatalogPage({
  directory,
}: {
  directory?: "demos" | "patterns";
}) {
  const { strings, locale } = useSiteStrings();
  const searchRef = useRef<HTMLInputElement>(null);
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const hydrated = useHydrated();
  const filters = readFilters(hydrated ? params : new URLSearchParams());
  // Keep bookmarked catalog searches usable without showing filters on the homepage.
  // Clearing them must not remove the field someone is typing in.
  const filtering =
    hydrated &&
    Boolean((location.state as { filtering?: boolean } | null)?.filtering);
  const home =
    !directory &&
    !filtering &&
    !filters.query &&
    !filters.tag &&
    !filters.execution;
  const entries = directory
    ? catalog.filter(
        (entry) => entry.kind === (directory === "demos" ? "demo" : "pattern"),
      )
    : home
      ? catalog.filter(
          (entry) =>
            entry.kind === "demo" &&
            entry.resources.some((resource) => resource.kind === "article"),
        )
      : catalog;
  const allTags = [...new Set(entries.flatMap((entry) => entry.tags))].sort();
  const visible = filterCatalog(entries, filters, locale);
  // History changes before React finishes a route transition. Read that URL
  // when composing edits so a second control cannot overwrite the first one.
  const currentParams = () => new URLSearchParams(window.location.search);
  const apply = (next: URLSearchParams) =>
    setParams(next, {
      replace: true,
      state: { ...(location.state as object | null), filtering: true },
    });
  const change = (key: "q" | "tag" | "execution", value: string) =>
    apply(updateFilter(currentParams(), key, value));
  const clear = () => {
    const next = currentParams();
    for (const key of ["q", "tag", "execution"]) next.delete(key);
    apply(next);
    searchRef.current?.focus();
  };
  const content = (
    <Stack gap="xl" className="page">
      {directory && (
        <PageHeader
          className="mn-header"
          title={strings.directories[directory].title}
          description={strings.directories[directory].description}
        />
      )}
      {!home && (
        <>
          <Stack gap="md" role="search" aria-label={strings.search}>
            <Columns min="md" gap="md">
              <SearchInput
                ref={searchRef}
                name="catalog-search"
                placeholder={strings.search}
                label={strings.search}
                hideLabel={false}
                disabled={!hydrated}
                value={filters.query}
                onChange={(event) => change("q", event.currentTarget.value)}
              />
              <Select
                name="catalog-execution"
                label={strings.filterExecution}
                disabled={!hydrated}
                value={filters.execution}
                onChange={(event) =>
                  change("execution", event.currentTarget.value)
                }
                options={[
                  { value: "", label: strings.allExecutions },
                  ...executionModes.map((value) => ({
                    value,
                    label: strings.execution[value],
                  })),
                ]}
              />
            </Columns>
            <Cluster gap="xs" role="group" aria-label={strings.filterTags}>
              <Chip
                interactive
                disabled={!hydrated}
                active={!filters.tag}
                onActiveChange={() => change("tag", "")}
              >
                {strings.allTags}
              </Chip>
              {allTags.map((tag) => (
                <Chip
                  key={tag}
                  interactive
                  disabled={!hydrated}
                  active={filters.tag === tag}
                  onActiveChange={() =>
                    change(
                      "tag",
                      readFilters(currentParams()).tag === tag ? "" : tag,
                    )
                  }
                >
                  {tag}
                </Chip>
              ))}
            </Cluster>
          </Stack>
          <p className="count-line" role="status">
            {strings.count(visible.length, entries.length)}
          </p>
        </>
      )}
      {visible.length ? (
        <Columns
          min={home ? undefined : "lg"}
          renderAs={<ul />}
          className="lab-list plain-list demo-list"
        >
          {visible.map((entry) => (
            <li key={entry.slug}>
              <LabCard
                entry={entry}
                showMetadata={!home}
                returnTo={location.pathname + (hydrated ? location.search : "")}
              />
            </li>
          ))}
        </Columns>
      ) : (
        <EmptyState
          title={strings.noMatches}
          description={strings.noMatchesDescription}
          action={
            <Button variant="outline" onClick={clear}>
              {strings.clearFilters}
            </Button>
          }
        />
      )}
    </Stack>
  );
  if (directory) return content;
  return (
    <>
      <SiteBand surface="navy">
        <PageHeader
          variant="hero"
          title={
            <>
              {strings.catalogTitle}{" "}
              <span className="intro-highlight">
                {strings.catalogHighlight}
              </span>
            </>
          }
          description={strings.catalogIntro}
        />
      </SiteBand>
      <SiteBand surface="white">{content}</SiteBand>
    </>
  );
}
