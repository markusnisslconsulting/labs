import { useEffect, useState, useRef } from "react";
import { Nightfall } from "../../.storybook/examples/CoachingArt";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../components/Button";
import { Cluster } from "../components/Cluster";
import { TextField } from "../components/TextField";
import { Panel } from "../components/Panel";
import { MessagesSquare } from "lucide-react";
import { Accordion } from "../components/Accordion";
import { Stack } from "../components/Stack";
import { Columns } from "../components/Columns";
import "./Coaching.css";

const meta = {
  id: "foundations-coaching",
  title: "Examples/Coaching",
  parameters: { layout: "padded" },
} satisfies Meta;
export default meta;

function ReflectionForm() {
  const [idea, setIdea] = useState("");
  const [saved, setSaved] = useState("");
  return (
    <Panel className="coaching-note" aria-label="Gedanke für morgen">
      <Columns min="md" gap="xl">
        <Stack gap="sm">
          <h3>Ein Gedanke für morgen</h3>
          <p>Was möchtest du morgen anders machen? Ein Satz genügt.</p>
        </Stack>
        <Stack gap="lg">
          <TextField
            label="Mein nächster Schritt"
            placeholder="Ich plane eine Pause ein."
            value={idea}
            onChange={(event) => {
              setIdea(event.target.value);
              setSaved("");
            }}
          />
          <Cluster gap="md">
            <Button
              disabled={!idea.trim() || saved === idea}
              onClick={() => setSaved(idea)}
            >
              Merken
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setIdea("");
                setSaved("");
              }}
            >
              Leeren
            </Button>
          </Cluster>
          <p role="status">
            {saved
              ? "Für diese Ansicht gemerkt."
              : "Dein Text bleibt in dieser Ansicht."}
          </p>
        </Stack>
      </Columns>
    </Panel>
  );
}

function TokenList() {
  const ref = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  useEffect(() => {
    const node = ref.current!;
    const read = () => {
      const style = getComputedStyle(node);
      const roles = Array.from(style)
        .filter((name) => name.startsWith("--uix-"))
        .sort();
      setValues(
        Object.fromEntries(
          roles.map((name) => [
            name.slice(6),
            style.getPropertyValue(name).trim(),
          ]),
        ),
      );
    };
    read();
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "data-brand", "data-density"],
    });
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className="coaching-palette">
      <Columns min="sm">
        {Object.entries(values)
          .filter(([role]) =>
            /^(bg-|accent|text-primary|text-secondary|text-on|border-)/.test(
              role,
            ),
          )
          .map(([role, value]) => (
            <Stack gap="xs" key={role}>
              <div
                aria-hidden="true"
                style={{ background: `var(--uix-${role})` }}
              />
              <strong>{role}</strong>
              <span>{value}</span>
            </Stack>
          ))}
      </Columns>
      <details>
        <summary>Alle Design-Tokens</summary>
        <dl>
          {Object.entries(values).map(([role, value]) => (
            <div key={role}>
              <dt>--uix-{role}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </details>
    </div>
  );
}

function Studio({ paletteOnly = false }: { paletteOnly?: boolean }) {
  return (
    <div lang="de" className="coaching-stage">
      {!paletteOnly && (
        <div className="coaching-reflection">
          <div className="coaching-brand">
            <MessagesSquare aria-hidden size={24} />
            <strong>Markus Nissl Coaching</strong>
          </div>
          <Columns min="md" gap="xl">
            <Stack gap="lg">
              <h2>Was nimmst du mit in den Feierabend?</h2>
              <p>
                Der Laptop ist zu. Im Kopf läuft das Meeting weiter. Was
                beschäftigt dich gerade?
              </p>
              <Accordion>
                <Accordion.Item value="reach">
                  <Accordion.Trigger>
                    Ich bin immer erreichbar.
                  </Accordion.Trigger>
                  <Accordion.Panel>
                    <p>
                      Stell dir einen Abend ohne Nachrichten aus dem Team vor.
                      Was müsstest du vorher mit wem klären?
                    </p>
                  </Accordion.Panel>
                </Accordion.Item>
                <Accordion.Item value="doubt">
                  <Accordion.Trigger>Ich zweifle an mir.</Accordion.Trigger>
                  <Accordion.Panel>
                    <p>
                      Was würdest du jemandem aus deinem Team sagen, der nach
                      derselben Rückmeldung an sich zweifelt?
                    </p>
                  </Accordion.Panel>
                </Accordion.Item>
                <Accordion.Item value="change">
                  <Accordion.Trigger>
                    Ich möchte etwas verändern.
                  </Accordion.Trigger>
                  <Accordion.Panel>
                    <p>
                      Wann hast du dich zuletzt auf einen Arbeitstag gefreut?
                      Was war an diesem Tag anders?
                    </p>
                  </Accordion.Panel>
                </Accordion.Item>
              </Accordion>{" "}
            </Stack>
            <Nightfall />
          </Columns>
          <ReflectionForm />
          <p>Lebens- und Sozialberatung für Menschen in der Tech-Welt</p>
        </div>
      )}
      {paletteOnly ? (
        <TokenList />
      ) : (
        <details className="coaching-inspect">
          <summary>Farben und Design-Tokens ansehen</summary>
          <TokenList />
        </details>
      )}
    </div>
  );
}
export const Reflection: StoryObj = {
  parameters: { chromatic: { disableSnapshot: false } },
  render: () => <Studio />,
};
export const Palette: StoryObj = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => <Studio paletteOnly />,
};
