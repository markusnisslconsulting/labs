import { ArrowRight, ArrowDown, ArrowUp } from "lucide-react";
import { exampleHref } from "../../.storybook/examplePages";
import { Accordion } from "../components/Accordion";
import { ArticleCard } from "../components/ArticleCard";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Cluster } from "../components/Cluster";
import { Columns } from "../components/Columns";
import { PageHeader } from "../components/PageHeader";
import { PracticeCase } from "../components/PracticeCase";
import { Section } from "../components/Section";
import { ServiceCard } from "../components/ServiceCard";
import { SiteBand } from "../components/SiteBand";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { Stack } from "../components/Stack";

export type Language = "de" | "en";
const page = (lang: Language) =>
  `./iframe.html?id=examples-main-page--${lang === "de" ? "german" : "english"}&viewMode=story`;
const mark = (
  <span>
    <svg
      aria-hidden="true"
      width="32"
      height="24"
      viewBox="0 0 32 24"
      style={{ verticalAlign: "middle" }}
    >
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        d="M2 3l7 17 7-14 7 14 7-17"
      />
    </svg>{" "}
    Werkform
  </span>
);

export function Masthead({ lang }: { lang: Language }) {
  const de = lang === "de";
  return (
    <SiteHeader
      lang={lang}
      logo={<a href={page(lang)}>{mark}</a>}
      menuLabel={de ? "Menü" : "Menu"}
      navigationLabel={de ? "Hauptnavigation" : "Primary"}
      languages={
        <Cluster>
          {(["de", "en"] as const).map((locale) => (
            <a
              key={locale}
              lang={locale}
              hrefLang={locale}
              href={page(locale)}
              aria-current={lang === locale ? "page" : undefined}
            >
              {locale.toUpperCase()}
            </a>
          ))}
        </Cluster>
      }
      action={
        <Button
          renderAs={
            // eslint-disable-next-line jsx-a11y/anchor-has-content -- Button supplies the link text.
            <a href={page(lang) + "#contact"} />
          }
        >
          {de ? "Kontakt" : "Contact"}
        </Button>
      }
    >
      <a href={page(lang) + "#services"}>{de ? "Leistungen" : "Services"}</a>
      <a href={page(lang) + "#case"}>{de ? "Praxis" : "Case study"}</a>
      <a href={page(lang) + "#articles"}>{de ? "Artikel" : "Articles"}</a>
    </SiteHeader>
  );
}

export function Colophon({ lang }: { lang: Language }) {
  const de = lang === "de";
  return (
    <SiteFooter
      lang={lang}
      identity={mark}
      navigationLabel={de ? "Fußnavigation" : "Footer"}
    >
      <a href={page(lang) + "#questions"}>{de ? "Fragen" : "Questions"}</a>
      <a href={page(lang)}>
        {de ? "Nach oben" : "Back to top"}{" "}
        <ArrowUp size={16} aria-hidden="true" />
      </a>
    </SiteFooter>
  );
}

export function Introduction({ lang }: { lang: Language }) {
  const de = lang === "de";
  return (
    <PageHeader
      lang={lang}
      variant="hero"
      breadcrumb={
        <Badge tone="eyebrow">
          {de ? "Softwareentwicklung · Wien" : "Software engineering · Vienna"}
        </Badge>
      }
      title={
        de
          ? "Warum dauert ein Release drei Tage?"
          : "Why does a release take three days?"
      }
      description={
        de
          ? "Wir verfolgen eine Änderung vom ersten Commit bis zum Betrieb. Ihr Team sieht, wo es wartet und welche Prüfung sich automatisieren lässt."
          : "We trace one change from the first commit to production. Your team sees where work stalls and which checks it can automate."
      }
      actions={
        <>
          <Button
            size="lg"
            renderAs={
              // eslint-disable-next-line jsx-a11y/anchor-has-content -- Button supplies the link text.
              <a href={page(lang) + "#services"} />
            }
            trailing={<ArrowDown size={18} />}
          >
            {de ? "Leistungen" : "Services"}
          </Button>
          <Button
            variant="link"
            renderAs={
              // eslint-disable-next-line jsx-a11y/anchor-has-content -- Button supplies the link text.
              <a href={page(lang) + "#case"} />
            }
            trailing={<ArrowRight size={18} />}
          >
            {de ? "Praxisbeispiel" : "Read the case study"}
          </Button>
        </>
      }
    />
  );
}

const services = {
  en: [
    [
      "Delivery review",
      "Compare queue time with build time across the last ten releases.",
      "Trace a release",
    ],
    [
      "Test design",
      "Identify tests that share data and run them in isolation.",
      "Review test data",
    ],
    [
      "Deployment rehearsal",
      "Practise rolling back a database change in a test environment.",
      "Plan a rehearsal",
    ],
  ],
  de: [
    [
      "Releaseanalyse",
      "Wir vergleichen Wartezeit und Build-Dauer der letzten zehn Releases.",
      "Ablauf prüfen",
    ],
    [
      "Testdesign",
      "Wir trennen Tests, die dieselben Daten verändern.",
      "Testdaten prüfen",
    ],
    [
      "Probelauf",
      "Das Team nimmt eine Datenbankänderung in der Testumgebung zurück.",
      "Probelauf planen",
    ],
  ],
} as const;
export function Services({ lang }: { lang: Language }) {
  return (
    <Columns lang={lang}>
      {services[lang].map(([title, summary, action], i) => (
        <ServiceCard
          key={title}
          title={title}
          index={String(i + 1).padStart(2, "0")}
          action={action}
          href={page(lang) + ["#case", "#articles", "#questions"][i]}
        >
          {summary}
        </ServiceCard>
      ))}
    </Columns>
  );
}
export function CaseStudy({ lang }: { lang: Language }) {
  const de = lang === "de";
  return (
    <PracticeCase
      lang={lang}
      title={
        de ? "Eine Warteschlange für sechs Teams" : "One queue for six teams"
      }
      eyebrow={de ? "Aus der Praxis" : "Case study"}
      labels={
        de
          ? { situation: "Situation", finding: "Befund", approach: "Vorgehen" }
          : { situation: "Situation", finding: "Finding", approach: "Approach" }
      }
      situation={
        de
          ? "Sechs Teams teilen sich eine Testumgebung."
          : "Six teams share a test environment."
      }
      finding={
        de
          ? "Jeder Testlauf sperrt die Datenbank, auch wenn er nur Daten liest."
          : "Every test run locks the database, even when it only reads data."
      }
    >
      {de
        ? "Wir trennen Lesezugriffe von Schreibzugriffen und messen die Wartezeit pro Team."
        : "We separate reads from writes and measure queue time for each team."}
    </PracticeCase>
  );
}
function Cover() {
  return (
    <svg
      viewBox="0 0 400 180"
      aria-hidden="true"
      style={{
        display: "block",
        width: "100%",
        background: "var(--uix-bg-masthead)",
      }}
    >
      <g stroke="var(--uix-accent-on-dark)" strokeWidth="2" fill="none">
        {[40, 90, 140].map((y) => (
          <path key={y} d={`M0 ${y} H115 Q150 ${y} 180 90 T260 90 H400`} />
        ))}
      </g>
      {[40, 90, 140].map((y) => (
        <circle
          key={y}
          cx="90"
          cy={y}
          r="10"
          fill="var(--uix-accent-on-dark)"
        />
      ))}
      <rect
        x="270"
        y="65"
        width="50"
        height="50"
        rx="4"
        fill="var(--uix-accent-on-dark)"
      />
    </svg>
  );
}
export function Articles({ lang }: { lang: Language }) {
  const de = lang === "de";
  const href = exampleHref(
    "article",
    lang === "de"
      ? "examples-main-page--german"
      : "examples-main-page--english",
  );
  return (
    <Stack lang={lang} gap="xl">
      <ArticleCard
        variant="featured"
        title={
          de ? "Wie lange wartet ein Commit?" : "How long does a commit wait?"
        }
        href={href}
        meta={de ? "Analyse · 6 Minuten" : "Analysis · 6 min"}
        cover={<Cover />}
      >
        {de
          ? "Drei Zeitstempel zeigen, ob die Warteschlange oder der Build den Release verzögert."
          : "Three timestamps tell you whether the queue or the build delays a release."}
      </ArticleCard>
      <ArticleCard
        variant="list"
        title={
          de
            ? "Getrennte Testdaten für parallele Builds"
            : "Separate test data for parallel builds"
        }
        href={href}
        meta={de ? "Anleitung · 4 Minuten" : "Guide · 4 min"}
      >
        {de
          ? "Jeder Testlauf erhält ein eigenes Schema."
          : "Give each test run its own database schema."}
      </ArticleCard>
    </Stack>
  );
}
export function MainPage({ lang }: { lang: Language }) {
  const de = lang === "de";
  return (
    <div lang={lang}>
      <Masthead lang={lang} />
      <main>
        <SiteBand>
          <Introduction lang={lang} />
        </SiteBand>
        <SiteBand surface="field">
          <Section
            gap="2xl"
            id="services"
            title={de ? "Leistungen" : "Services"}
          >
            <Services lang={lang} />
          </Section>
        </SiteBand>
        <SiteBand surface="white" id="case">
          <CaseStudy lang={lang} />
        </SiteBand>
        <SiteBand>
          <Section gap="2xl" id="articles" title={de ? "Artikel" : "Articles"}>
            <Articles lang={lang} />
          </Section>
        </SiteBand>
        <SiteBand surface="white">
          <Section
            title={de ? "Häufige Fragen" : "Common questions"}
            id="questions"
          >
            <Accordion
              items={[
                {
                  id: "setup",
                  title: de
                    ? "Was brauchen wir für den Probelauf?"
                    : "What do we need for a rehearsal?",
                  body: de
                    ? "Eine isolierte Datenbank mit Beispieldaten und das letzte Release."
                    : "An isolated database with sample data and the previous release.",
                },
                {
                  id: "people",
                  title: de ? "Wer nimmt teil?" : "Who takes part?",
                  body: de
                    ? "Je eine Person aus Entwicklung und Betrieb."
                    : "One developer and one operations engineer.",
                },
              ]}
            />
          </Section>
        </SiteBand>
        <SiteBand surface="tint">
          <Section
            id="contact"
            title={de ? "Release besprechen" : "Discuss a release"}
          >
            <span>release@werkform.example</span>
          </Section>
        </SiteBand>
      </main>
      <Colophon lang={lang} />
    </div>
  );
}
