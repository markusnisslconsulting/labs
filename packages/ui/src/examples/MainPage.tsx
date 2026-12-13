import { Card } from "../components/Card";
import { Container } from "../components/Container";
import { Heading, nextHeadingLevel, useHeadingLevel } from "../heading";
import "../styles/editorial.css";
import { ArrowRight, ArrowUp, Menu, X } from "lucide-react";
import { ConsultingLogo } from "../../.storybook/brand/ConsultingLogo";
import { exampleHref } from "../../.storybook/examplePages";
import { Accordion } from "../components/Accordion";
import "../components/ArticleCard.css";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Cluster } from "../components/Cluster";
import { Columns } from "../components/Columns";
import { PageHeader } from "../components/PageHeader";
import "../components/PracticeCase.css";
import { Section } from "../components/Section";
import "../components/ServiceCard.css";
import "../components/SiteBand.css";
import "../components/SiteFooter.css";
import "../components/SiteHeader.css";
import { Stack } from "../components/Stack";

export type Language = "de" | "en";
const page = (lang: Language) =>
  `./iframe.html?id=examples-main-page--${lang === "de" ? "german" : "english"}&viewMode=story`;
const email = "contact@markusnissl.com";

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
            <span>© Markus Nissl Consulting GmbH</span>
            <nav aria-label={de ? "Fußnavigation" : "Footer"}>
              <Cluster gap="xl">
                <a href={page(lang) + "#contact"}>{email}</a>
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
          {de ? "KI-Beratung · Wien" : "AI consulting · Vienna"}
        </Badge>
      }
      title={
        de
          ? "Was darf Ihr KI-Agent selbst entscheiden?"
          : "What can your AI agent decide on its own?"
      }
      description={
        de
          ? "Mit Unternehmen und Softwareteams in Österreich kläre ich, welche Daten ein Agent lesen darf und wann ein Mensch eine Aktion freigeben muss."
          : "I help businesses and software teams across Austria decide which data an agent can read and which actions need human approval."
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

const services = {
  en: [
    [
      "Enterprise AI & RAG",
      "We check whether your chatbot finds the current version of a policy and cites the right passage.",
      "Discuss document search",
    ],
    [
      "AI agents in production",
      "We set permissions so an agent can draft an order but needs approval to send it.",
      "Discuss agent permissions",
    ],
    [
      "Knowledge Graph consulting",
      "We connect products, parts and suppliers so your team can find every product affected by a delayed delivery.",
      "Discuss knowledge graphs",
    ],
    [
      "Agentic Engineering workshop for developer teams",
      "Your developers practise giving a coding agent a small task, checking its changes and testing the result.",
      "Plan a team workshop",
    ],
    [
      "Independent AI second opinion",
      "I review the proposed architecture with your IT team and flag what to test before choosing a vendor.",
      "Discuss an architecture review",
    ],
  ],
  de: [
    [
      "Enterprise-KI-Architektur und RAG",
      "Wir prüfen, ob Ihr Chatbot die aktuelle Fassung einer Richtlinie findet und die richtige Stelle zitiert.",
      "Dokumentensuche besprechen",
    ],
    [
      "KI-Agenten zuverlässig in Produktion",
      "Wir richten die Rechte so ein, dass ein Agent eine Bestellung vorbereiten kann, sie aber erst nach Freigabe abschickt.",
      "Zugriffsrechte besprechen",
    ],
    [
      "Knowledge-Graph-Beratung",
      "Wir verknüpfen Produkte, Bauteile und Lieferanten. So sieht Ihr Team, welche Produkte von einer Lieferverzögerung betroffen sind.",
      "Wissensgraph besprechen",
    ],
    [
      "KI-Workshop für Entwicklerteams",
      "Ihr Team übt, einem Coding-Agenten eine Aufgabe zu stellen, seine Änderungen zu prüfen und das Ergebnis zu testen.",
      "Workshop planen",
    ],
    [
      "Unabhängige KI-Zweitmeinung",
      "Ich prüfe die vorgeschlagene Architektur mit Ihrer IT und zeige, was Sie vor der Anbieterwahl testen sollten.",
      "Architekturprüfung besprechen",
    ],
  ],
} as const;
export function Services({ lang }: { lang: Language }) {
  const level = nextHeadingLevel(useHeadingLevel());
  return (
    <Columns lang={lang}>
      {services[lang].map(([title, summary, action], i) => (
        <Card key={title} className="uix-service-card">
          <Card.Body>
            <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <Heading level={level}>{title}</Heading>
            <div>{summary}</div>
            <a href={page(lang) + "#contact"}>
              {action}
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </Card.Body>
        </Card>
      ))}
    </Columns>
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
            ? "Warum die Suche wichtige Urteile übersieht"
            : "Why a legal search misses relevant judgments"}
        </Heading>
      </Stack>
      <dl>
        <dt>Situation</dt>
        <dd>
          {de
            ? "Eine Kanzlei testet die Suche mit Fragen aus dem Alltag. In der Trefferliste fehlen Urteile, die das Team kennt."
            : "A law firm tests its search tool with everyday questions. Judgments the team knows are relevant are missing."}
        </dd>
        <dt>{de ? "Befund" : "Finding"}</dt>
        <dd>
          {de
            ? "Gerichte verwenden andere Begriffe als die Fragenden. Die Ähnlichkeitssuche allein erkennt den Zusammenhang nicht immer."
            : "Courts use different terms for the same issue. Similarity search alone can miss the connection."}
        </dd>
        <dt>{de ? "Vorgehen" : "Approach"}</dt>
        <dd>
          {de
            ? "Die Kanzlei ordnet Alltagsbegriffen die passenden Rechtsbegriffe zu. An bekannten Fällen prüft sie, ob die kombinierte Suche die fehlenden Urteile findet."
            : "The team pairs everyday phrases with legal terms and reruns the same searches to check whether the missing judgments appear."}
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
            <div>
              {de ? "Benutzeroberflächen · Englisch" : "User interfaces"}
            </div>
            <Heading level={level}>
              <a href={href}>
                <span lang="en">The Chat Box Is a Log</span>
              </a>
            </Heading>
            <div>
              {de
                ? "Der Chat zeigt den Gesprächsverlauf. Wo sieht das Team, welche Änderungen noch auf Freigabe warten?"
                : "Chat shows what was said. Where can your team see which changes still need approval?"}
            </div>
          </Stack>
        </Card.Body>
      </Card>
      <Card className="uix-article-card" data-variant="list">
        <Card.Body>
          <Stack gap="sm">
            <div>
              {de ? "Produktentwicklung · Englisch" : "Product development"}
            </div>
            <Heading level={level}>
              <a href={href}>
                <span lang="en">Declare Your Product&apos;s Verbs</span>
              </a>
            </Heading>
            <div>
              {de
                ? "Wie Sie festlegen, welche Aktionen ein KI-Agent in Ihrer Anwendung ausführen darf."
                : "How to define the actions an AI agent can take in your application."}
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
          data-uix-surface="paper"
          data-spacing="section"
        >
          <Container>
            <Introduction lang={lang} />
          </Container>
        </div>
        <div
          className="uix-site-band"
          data-uix-surface="field"
          data-spacing="section"
        >
          <Container>
            <Section
              gap="2xl"
              id="services"
              title={de ? "Leistungen" : "Services"}
            >
              <Services lang={lang} />
            </Section>
          </Container>
        </div>
        <div
          className="uix-site-band"
          data-uix-surface="white"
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
              title={de ? "Häufige Fragen" : "Common questions"}
              id="questions"
            >
              <Accordion>
                <Accordion.Item value="setup">
                  <Accordion.Trigger>
                    {de
                      ? "Was sollen wir zum Erstgespräch mitbringen?"
                      : "What should we bring to the intro call?"}
                  </Accordion.Trigger>
                  <Accordion.Panel>
                    <p>
                      {de
                        ? "Ein anonymisiertes Beispiel genügt. Beschreiben Sie, was die KI tun sollte und was stattdessen passiert ist."
                        : "Bring one anonymised example. Describe what you expected the AI to do and what happened instead."}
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
                        ? "Laden Sie eine Person ein, die den Ablauf im Alltag kennt, und eine aus der IT, die die Systeme betreut."
                        : "Invite someone who knows the day-to-day process and someone from IT who knows the systems involved."}
                    </p>
                  </Accordion.Panel>
                </Accordion.Item>
              </Accordion>{" "}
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
