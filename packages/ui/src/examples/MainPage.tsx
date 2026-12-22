import { Card } from "../components/Card";
import { Container } from "../components/Container";
import { Heading, nextHeadingLevel, useHeadingLevel } from "../heading";
import "../styles/editorial.css";
import {
  ArrowRight,
  ArrowUp,
  ChevronRight,
  DoorOpen,
  FileCheck2,
  Menu,
  Truck,
  Users,
  Volume2,
  X,
} from "lucide-react";
import { ConsultingLogo } from "../../.storybook/brand/ConsultingLogo";
import { exampleHref } from "../../.storybook/examplePages";
import { Accordion } from "../components/Accordion";
import "../components/ArticleCard.css";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Cluster } from "../components/Cluster";
import { Tabs } from "../components/Tabs";
import "./MainPage.css";
import { PageHeader } from "../components/PageHeader";
import "../components/PracticeCase.css";
import { Section } from "../components/Section";
import "../components/SiteBand.css";
import "../components/SiteFooter.css";
import "../components/SiteHeader.css";
import { Stack } from "../components/Stack";

export type Language = "de" | "en";
const page = (lang: Language) =>
  `./iframe.html?id=examples-main-page--${lang === "de" ? "german" : "english"}&viewMode=story`;
const email = "hello@lindgren.example";

export function Masthead({ lang }: { lang: Language }) {
  const de = lang === "de";
  const links = (
    <>
      <a href={page(lang) + "#services"}>{de ? "Leistungen" : "Services"}</a>
      <a href={page(lang) + "#case"}>{de ? "Praxis" : "Case study"}</a>
      <a href={page(lang) + "#articles"}>{de ? "Artikel" : "Articles"}</a>
    </>
  );
  const navigationLabel = de ? "Hauptnavigation" : "Primary";
  return (
    <header lang={lang} className="uix-site-header">
      <div
        className="uix-site-band"
        data-uix-surface="navy"
        data-spacing="compact"
      >
        <Container>
          <Cluster justify="between" gap="lg">
            <div className="uix-wordmark">
              <a href={page(lang)}>
                <ConsultingLogo />
              </a>
            </div>
            <nav aria-label={navigationLabel} className="uix-wide-nav">
              <Cluster gap="xl">{links}</Cluster>
            </nav>
            <Cluster className="uix-header-tools" gap="lg">
              <Cluster className="uix-languages">
                {(["en", "de"] as const).map((locale) => (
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
              <Button
                variant="outline"
                trailing={<ArrowRight aria-hidden size={16} />}
                renderAs={
                  // eslint-disable-next-line jsx-a11y/anchor-has-content -- Button supplies the link text.
                  <a href={page(lang) + "#contact"} />
                }
              >
                {de ? "Erstgespräch" : "Book a call"}
              </Button>
              <details
                className="uix-mobile-nav"
                onKeyDownCapture={(event) => {
                  if (event.key === "Escape") {
                    event.currentTarget.open = false;
                    event.currentTarget.querySelector("summary")?.focus();
                  }
                }}
              >
                <summary tabIndex={0}>
                  <span className="uix-visually-hidden">
                    {de ? "Menü" : "Menu"}
                  </span>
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
                  <Stack>{links}</Stack>
                </nav>
              </details>
            </Cluster>
          </Cluster>
        </Container>
      </div>
    </header>
  );
}

export function Colophon({ lang }: { lang: Language }) {
  const de = lang === "de";
  return (
    <footer lang={lang} className="uix-site-footer">
      <div
        className="uix-site-band"
        data-uix-surface="navy"
        data-spacing="compact"
      >
        <Container>
          <Cluster justify="between" gap="xl">
            <span>© Lindgren Studio</span>
            <nav aria-label={de ? "Fußnavigation" : "Footer"}>
              <Cluster gap="xl">
                <a href={page(lang) + "#services"}>
                  {de ? "Leistungen" : "Services"}
                </a>
                <a href={page(lang) + "#articles"}>
                  {de ? "Artikel" : "Articles"}
                </a>
                <a href={page(lang) + "#questions"}>
                  {de ? "Fragen" : "Questions"}
                </a>
                <a href={page(lang)}>
                  {de ? "Nach oben" : "Back to top"}{" "}
                  <ArrowUp size={16} aria-hidden />
                </a>
              </Cluster>
            </nav>
          </Cluster>
        </Container>
      </div>
    </footer>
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
          {de ? "Büroplanung · Beispielstadt" : "Office planning · Sampletown"}
        </Badge>
      }
      title={
        de
          ? "Der Plan sieht gut aus. Lässt sich darin arbeiten?"
          : "The floor plan looks good. Can your team work in it?"
      }
      description={
        de
          ? "Wir begleiten Ihr Team einen Tag lang und zeigen, wo Platz fehlt und welche Räume leer bleiben."
          : "We follow your team for a day to see where space runs short and which rooms stay empty."
      }
      actions={
        <>
          <Button
            size="lg"
            renderAs={
              // eslint-disable-next-line jsx-a11y/anchor-has-content -- Button supplies the link text.
              <a href={page(lang) + "#contact"} />
            }
          >
            {de ? "Erstgespräch vereinbaren" : "Book an intro call"}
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

const topicIcons = [Volume2, Users, DoorOpen, Truck, FileCheck2];
export function Services({ lang }: { lang: Language }) {
  const de = lang === "de";
  const level = nextHeadingLevel(useHeadingLevel());
  const situations: [string, string][] = de
    ? [
        [
          "Zu laut",
          "Wo kann das Team telefonieren, ohne die anderen zu stören?",
        ],
        [
          "Zu wenig Platz",
          "Zehn Personen kommen dazu. Welche Räume lassen sich anders nutzen?",
        ],
        [
          "Leere Räume",
          "Warum ist der große Besprechungsraum gebucht und trotzdem leer?",
        ],
        [
          "Umzug planen",
          "Welche Möbel kommen mit und was braucht der neue Standort?",
        ],
        [
          "Angebote vergleichen",
          "Welches Angebot passt auch zu unserem Grundriss?",
        ],
      ]
    : [
        [
          "Too much noise",
          "Where can people take calls without disturbing everyone else?",
        ],
        [
          "Not enough space",
          "Ten people are joining. Which rooms could we use differently?",
        ],
        [
          "Empty rooms",
          "Why is the large meeting room booked and still empty?",
        ],
        [
          "Planning a move",
          "Which furniture comes along and what does the new site need?",
        ],
        [
          "Comparing proposals",
          "Which proposal will work with our own floor plan?",
        ],
      ];
  return (
    <Tabs
      orientation="vertical"
      defaultValue="0"
      lang={lang}
      className="mn-situations"
    >
      <Tabs.List aria-label={de ? "Anliegen" : "Topics"}>
        {situations.map(([label], index) => {
          const Icon = topicIcons[index]!;
          return (
            <Tabs.Tab key={label} value={String(index)}>
              <Icon size={20} aria-hidden />
              {label}
              <ChevronRight size={18} aria-hidden />
            </Tabs.Tab>
          );
        })}
      </Tabs.List>
      {situations.map(([label, question], index) => (
        <Tabs.Panel key={label} value={String(index)} keepMounted>
          <Heading level={level}>{question}</Heading>
          <Button
            renderAs={
              // eslint-disable-next-line jsx-a11y/anchor-has-content -- Button supplies the link text.
              <a href={page(lang) + (index === 0 ? "#case" : "#contact")} />
            }
          >
            {index === 0
              ? de
                ? "Zum Praxisbeispiel"
                : "See an example"
              : de
                ? "Erstgespräch"
                : "Book a call"}
          </Button>
        </Tabs.Panel>
      ))}
    </Tabs>
  );
}
export function CaseStudy({ lang }: { lang: Language }) {
  const level = nextHeadingLevel(useHeadingLevel());
  const de = lang === "de";
  return (
    <article lang={lang} className="uix-practice-case">
      <Stack gap="sm">
        <Badge tone="eyebrow">{de ? "Aus der Praxis" : "Case study"}</Badge>
        <Heading level={level}>
          {de
            ? "Warum ist nie ein Raum frei?"
            : "Why is there never a free room?"}
        </Heading>
      </Stack>
      <dl>
        <dt>Situation</dt>
        <dd>
          {de
            ? "Ein Team mit 40 Personen teilt sich vier Besprechungsräume. Im Kalender sind alle vier bis Freitag ausgebucht."
            : "A team of 40 shares four meeting rooms. The calendar shows all four booked until Friday."}
        </dd>
        <dt>{de ? "Befund" : "Finding"}</dt>
        <dd>
          {de
            ? "Eine Woche lang wurde gezählt. Jede dritte Buchung blieb ungenutzt, meist waren es alte Serientermine."
            : "We counted for a week. One booking in three went unused, mostly old recurring meetings."}
        </dd>
        <dt>{de ? "Vorgehen" : "Approach"}</dt>
        <dd>
          {de
            ? "Das Team löscht alte Serientermine und gibt Räume nach zehn Minuten frei. Danach wird noch einmal gezählt."
            : "The team clears old recurring meetings and releases a room after ten minutes. Then we count again."}
        </dd>
      </dl>
    </article>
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
  const level = nextHeadingLevel(useHeadingLevel());
  const de = lang === "de";
  const href = exampleHref(
    "article",
    lang === "de"
      ? "examples-main-page--german"
      : "examples-main-page--english",
  );
  return (
    <Stack lang={lang} gap="xl">
      <Card className="uix-article-card" data-variant="featured">
        <Card.Media ratio="20 / 9">
          <Cover />
        </Card.Media>
        <Card.Body>
          <Stack gap="sm">
            <div>{de ? "Arbeitsräume · Englisch" : "Workspaces"}</div>
            <Heading level={level}>
              <a href={href}>
                <span lang="en">A Desk Is Not a Meeting Room</span>{" "}
                <ArrowRight size={18} aria-hidden />
              </a>
            </Heading>
            <div>
              {de
                ? "Videoanrufe am Schreibtisch stören alle. Wo finden kurze Gespräche Platz?"
                : "Video calls at a desk disturb everyone nearby. Where can short conversations go?"}
            </div>
          </Stack>
        </Card.Body>
      </Card>
      <Card className="uix-article-card" data-variant="list">
        <Card.Body>
          <Stack gap="sm">
            <div>{de ? "Umzug · Englisch" : "Moving"}</div>
            <Heading level={level}>
              <a href={href}>
                <span lang="en">Measure the Doors First</span>{" "}
                <ArrowRight size={18} aria-hidden />
              </a>
            </Heading>
            <div>
              {de
                ? "Was Sie vor dem Umzugstag messen sollten, damit die Möbel durch das Treppenhaus passen."
                : "What to measure before moving day so the furniture fits through the stairwell."}
            </div>
          </Stack>
        </Card.Body>
      </Card>
    </Stack>
  );
}
export function MainPage({ lang }: { lang: Language }) {
  const de = lang === "de";
  return (
    <div lang={lang} className="mn-frame">
      <Masthead lang={lang} />
      <main>
        <div
          className="uix-site-band"
          data-uix-surface="navy"
          data-spacing="section"
        >
          <Container>
            <Introduction lang={lang} />
          </Container>
        </div>
        <div
          className="uix-site-band"
          data-uix-surface="white"
          data-spacing="section"
        >
          <Container>
            <Section
              gap="2xl"
              id="services"
              title={
                de ? "Was beschäftigt Sie gerade?" : "What are you working on?"
              }
            >
              <Services lang={lang} />
            </Section>
          </Container>
        </div>
        <div
          className="uix-site-band"
          data-uix-surface="field"
          data-spacing="section"
          id="case"
        >
          <Container>
            <CaseStudy lang={lang} />
          </Container>
        </div>
        <div
          className="uix-site-band"
          data-uix-surface="paper"
          data-spacing="section"
        >
          <Container>
            <Section
              gap="2xl"
              id="articles"
              title={de ? "Artikel" : "Articles"}
            >
              <Articles lang={lang} />
            </Section>
          </Container>
        </div>
        <div
          className="uix-site-band"
          data-uix-surface="white"
          data-spacing="section"
        >
          <Container>
            <Section
              className="mn-questions"
              title={de ? "Häufige Fragen" : "Common questions"}
              id="questions"
            >
              <Accordion multiple>
                <Accordion.Item value="setup">
                  <Accordion.Trigger>
                    {de
                      ? "Was sollen wir zum Erstgespräch mitbringen?"
                      : "What should we bring to the intro call?"}
                  </Accordion.Trigger>
                  <Accordion.Panel>
                    <p>
                      {de
                        ? "Ein Grundriss genügt. Markieren Sie, wo es eng wird und welche Räume meist leer stehen."
                        : "Bring a floor plan. Mark where it gets crowded and which rooms are usually empty."}
                    </p>
                  </Accordion.Panel>
                </Accordion.Item>
                <Accordion.Item value="people">
                  <Accordion.Trigger>
                    {de ? "Wer nimmt teil?" : "Who should join?"}
                  </Accordion.Trigger>
                  <Accordion.Panel>
                    <p>
                      {de
                        ? "Laden Sie eine Person ein, die täglich im Büro arbeitet, und eine, die Räume und Möbel verwaltet."
                        : "Invite someone who works in the office every day and someone who looks after rooms and furniture."}
                    </p>
                  </Accordion.Panel>
                </Accordion.Item>
              </Accordion>
            </Section>
          </Container>
        </div>
        <div
          className="uix-site-band"
          data-uix-surface="tint"
          data-spacing="section"
        >
          <Container>
            <Section
              id="contact"
              title={de ? "Erstgespräch vereinbaren" : "Book an intro call"}
            >
              <span>{email}</span>
            </Section>
          </Container>
        </div>
      </main>
      <Colophon lang={lang} />
    </div>
  );
}
