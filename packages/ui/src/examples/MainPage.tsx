import "../styles/editorial.css";
import { ArrowRight, ArrowUp } from "lucide-react";
import { ConsultingLogo } from "../../.storybook/brand/ConsultingLogo";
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
const email = "contact@markusnissl.com";

export function Masthead({ lang }: { lang: Language }) {
  const de = lang === "de";
  return (
    <SiteHeader
      lang={lang}
      logo={
        <a href={page(lang)}>
          <ConsultingLogo />
        </a>
      }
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
      identity={
        <span style={{ display: "grid", gap: "var(--uix-gap-sm)" }}>
          <ConsultingLogo />
          <span>Markus Nissl Consulting GmbH</span>
          <span>{email}</span>
        </span>
      }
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
  return (
    <Columns lang={lang}>
      {services[lang].map(([title, summary, action], i) => (
        <ServiceCard
          key={title}
          title={title}
          index={String(i + 1).padStart(2, "0")}
          action={action}
          href={page(lang) + "#contact"}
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
        de
          ? "Warum die Suche wichtige Urteile übersieht"
          : "Why a legal search misses relevant judgments"
      }
      eyebrow={de ? "Aus der Praxis" : "Case study"}
      labels={
        de
          ? { situation: "Situation", finding: "Befund", approach: "Vorgehen" }
          : { situation: "Situation", finding: "Finding", approach: "Approach" }
      }
      situation={
        de
          ? "Eine Kanzlei testet die Suche mit Fragen aus dem Alltag. In der Trefferliste fehlen Urteile, die das Team kennt."
          : "A law firm tests its search tool with everyday questions. Judgments the team knows are relevant are missing."
      }
      finding={
        de
          ? "Gerichte verwenden andere Begriffe als die Fragenden. Die Ähnlichkeitssuche allein erkennt den Zusammenhang nicht immer."
          : "Courts use different terms for the same issue. Similarity search alone can miss the connection."
      }
    >
      {de
        ? "Die Kanzlei ordnet Alltagsbegriffen die passenden Rechtsbegriffe zu. An bekannten Fällen prüft sie, ob die kombinierte Suche die fehlenden Urteile findet."
        : "The team pairs everyday phrases with legal terms and reruns the same searches to check whether the missing judgments appear."}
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
        title={<span lang="en">The Chat Box Is a Log</span>}
        href={href}
        meta={de ? "Benutzeroberflächen · Englisch" : "User interfaces"}
        cover={<Cover />}
      >
        {de
          ? "Der Chat zeigt den Gesprächsverlauf. Wo sieht das Team, welche Änderungen noch auf Freigabe warten?"
          : "Chat shows what was said. Where can your team see which changes still need approval?"}
      </ArticleCard>
      <ArticleCard
        variant="list"
        title={<span lang="en">Declare Your Product&apos;s Verbs</span>}
        href={href}
        meta={de ? "Produktentwicklung · Englisch" : "Product development"}
      >
        {de
          ? "Wie Sie festlegen, welche Aktionen ein KI-Agent in Ihrer Anwendung ausführen darf."
          : "How to define the actions an AI agent can take in your application."}
      </ArticleCard>
    </Stack>
  );
}
export function MainPage({ lang }: { lang: Language }) {
  const de = lang === "de";
  return (
    <div lang={lang} className="mn-frame">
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
                    ? "Was sollen wir zum Erstgespräch mitbringen?"
                    : "What should we bring to the intro call?",
                  body: de
                    ? "Ein anonymisiertes Beispiel genügt. Beschreiben Sie, was die KI tun sollte und was stattdessen passiert ist."
                    : "Bring one anonymised example. Describe what you expected the AI to do and what happened instead.",
                },
                {
                  id: "people",
                  title: de ? "Wer nimmt teil?" : "Who should join?",
                  body: de
                    ? "Laden Sie eine Person ein, die den Ablauf im Alltag kennt, und eine aus der IT, die die Systeme betreut."
                    : "Invite someone who knows the day-to-day process and someone from IT who knows the systems involved.",
                },
              ]}
            />
          </Section>
        </SiteBand>
        <SiteBand surface="tint">
          <Section
            id="contact"
            title={de ? "Erstgespräch vereinbaren" : "Book an intro call"}
          >
            <span>{email}</span>
          </Section>
        </SiteBand>
      </main>
      <Colophon lang={lang} />
    </div>
  );
}
