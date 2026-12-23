import "./music.css";
import { Avatar } from "@markusnisslconsulting/ui/components/Avatar";
import { Cluster } from "@markusnisslconsulting/ui/components/Cluster";
import { Playback } from "./Playback";
import record from "./record.svg";
import { Badge } from "@markusnisslconsulting/ui/components/Badge";
import { Button } from "@markusnisslconsulting/ui/components/Button";
import { Checkbox } from "@markusnisslconsulting/ui/components/Checkbox";
import { Panel } from "@markusnisslconsulting/ui/components/Panel";
import { Select } from "@markusnisslconsulting/ui/components/Select";
import { Stack } from "@markusnisslconsulting/ui/components/Stack";
import { Tabs } from "@markusnisslconsulting/ui/components/Tabs";
import { Textarea } from "@markusnisslconsulting/ui/components/Textarea";
import { useEffect, useRef, useState } from "react";
import { A2UIRenderer } from "./A2UIRenderer";
import {
  actionFrom,
  receiveA2UI,
  writePath,
  type A2UIMessage,
  type Surface,
} from "./a2ui";
import {
  initialAgentView,
  proposalEvents,
  receiveEvent,
  responseEvents,
  resultText,
  runInput,
  type DemoEvent,
} from "./events";
import { components, surfaceMessages, surfaceResult } from "./surfaces";
import {
  createTicketService,
  type Decision,
  type TicketId,
  type Team,
} from "./ticket";
import { useStrings } from "./strings";
type Mode = "agui" | "a2ui";
type Entry = { direction: string; name: string; payload: unknown };
function pause(ms: number, signal: AbortSignal) {
  return new Promise<boolean>((resolve) => {
    if (signal.aborted) return resolve(false);
    const done = (value: boolean) => {
      clearTimeout(timer);
      signal.removeEventListener("abort", aborted);
      resolve(value);
    };
    const aborted = () => done(false);
    const timer = setTimeout(() => done(true), ms);
    signal.addEventListener("abort", aborted, { once: true });
  });
}
function ProtocolDemo({ mode, id }: { mode: Mode; id: TicketId }) {
  const strings = useStrings();
  const playback = id === "T-105";
  const s = playback ? { ...strings, ...strings.playback } : strings;
  const service = useRef(createTicketService(id));
  const [ticket, setTicket] = useState(() => createTicketService(id).read());
  const [view, setView] = useState(() => initialAgentView(id));
  const [surface, setSurface] = useState<Surface | null>(null);
  const surfaceRef = useRef<Surface | null>(null);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [phase, setPhase] = useState<
    "idle" | "receiving" | "review" | "saving" | "done"
  >("idle");
  const [choose, setChoose] = useState(mode === "a2ui");
  const [playerKey, resetPlayer] = useState(0);
  const [guess, setGuess] = useState<Team>();
  const [refuse, setRefuse] = useState(false);
  const [notice, setNotice] = useState("");
  const [editor, setEditor] = useState("");
  const [editorNotice, setEditorNotice] = useState("");
  const abort = useRef<AbortController | null>(null);
  useEffect(() => () => abort.current?.abort(), []);
  const busy = phase === "receiving" || phase === "saving";
  const assistant = useRef<HTMLElement>(null);
  // Each step disables or removes the button that started it.
  useEffect(() => {
    if (busy) assistant.current?.focus();
  }, [busy]);
  const log = (direction: string, name: string, payload: unknown) =>
    setEntries((previous) => [
      ...previous,
      { direction, name, payload: structuredClone(payload) },
    ]);
  function emit(event: DemoEvent) {
    log(s.server, event.type, event);
    setView((previous) => receiveEvent(previous, event));
  }
  function deliver(message: unknown) {
    const next = receiveA2UI(surfaceRef.current, message);
    surfaceRef.current = next;
    setSurface(next);
    const parsed = message as A2UIMessage;
    log(
      s.a2uiServer,
      Object.keys(parsed).find((key) => key !== "version")!,
      parsed,
    );
  }
  function reset() {
    abort.current?.abort();
    service.current = createTicketService(id);
    setTicket(service.current.read());
    setView(initialAgentView(id));
    setSurface(null);
    surfaceRef.current = null;
    setEntries([]);
    setPhase("idle");
    setGuess(undefined);
    resetPlayer((key) => key + 1);
    setNotice("");
    setEditorNotice("");
    setRefuse(false);
    setEditor("");
  }
  async function run() {
    const controller = new AbortController();
    abort.current = controller;
    setPhase("receiving");
    setNotice("");
    if (mode === "agui") {
      log(s.client, s.runRequest, runInput(s, view.state));
      for (const event of proposalEvents(s, id)) {
        if (!(await pause(110, controller.signal))) return;
        emit(event);
      }
    } else {
      log(s.client, s.inputRequest, {
        request: choose ? s.chooseRequest : s.request,
        ticketId: ticket.ticketId,
      });
      for (const message of surfaceMessages(s, choose, id)) {
        if (!(await pause(200, controller.signal))) return;
        deliver(message);
      }
      setEditor(
        JSON.stringify(
          {
            version: "v0.9.1",
            updateComponents: {
              surfaceId: "ticket-assignment",
              components: components(s, choose),
            },
          },
          null,
          2,
        ),
      );
    }
    setPhase("review");
  }
  async function decide(name: string, context: Record<string, unknown>) {
    if (phase !== "review") return;
    const controller = new AbortController();
    abort.current = controller;
    setPhase("saving");
    setNotice("");
    if (!(await pause(500, controller.signal))) return;
    const decision: Decision =
      name === "discard_assignment"
        ? { kind: "discarded" }
        : name === "save_assignment"
          ? service.current.save(context["ticketId"], context["teamId"], refuse)
          : { kind: "refused" };
    setRefuse(false);
    log(s.service, decision.kind, decision);
    if (decision.kind === "saved") setTicket(decision.ticket);
    if (mode === "agui") {
      log(s.client, s.runRequest, runInput(s, view.state, decision));
      for (const event of responseEvents(s, decision, view.state)) {
        if (!(await pause(90, controller.signal))) return;
        emit(event);
      }
      setPhase("done");
    } else {
      for (const message of surfaceResult(s, decision)) deliver(message);
      setPhase(decision.kind === "refused" ? "review" : "done");
    }
    setNotice(resultText(s, decision));
  }
  function userAction(componentId: string) {
    if (!surfaceRef.current || phase !== "review") return;
    const message = actionFrom(surfaceRef.current, componentId);
    log(s.a2uiClient, s.action, message);
    void decide(message.action.name, message.action.context);
  }
  return (
    <Stack gap="lg">
      <p className="demo-caption">
        {mode === "agui" ? s.fixedIntro : s.a2uiIntro}
      </p>
      <div className="shop-split">
        <aside className="shop-case" aria-label={s.ticket}>
          <img className="shop-art" src={record} alt="" />
          <Stack className="shop-info" gap="lg">
            {playback ? (
              <Playback key={playerKey} />
            ) : (
              <>
                <Cluster justify="between" gap="sm">
                  <strong>{s.product}</strong>
                  <Badge>{s.plan}</Badge>
                </Cluster>
                <div className="shop-ledger">
                  {["09:41", "09:42"].map((time) => (
                    <Cluster key={time} justify="between" gap="sm">
                      <span className="demo-caption">{s.charge(time)}</span>
                      <strong>{s.price}</strong>
                    </Cluster>
                  ))}
                </div>
              </>
            )}
            <Stack gap="xs">
              <span className="demo-caption">{s.savedTeam}</span>
              <strong data-testid="saved-team" aria-live="polite">
                {s.teams[ticket.teamId]}
              </strong>
            </Stack>
            <Checkbox
              label={s.failNext}
              checked={refuse}
              onCheckedChange={setRefuse}
              disabled={busy || phase === "done"}
            />
          </Stack>
        </aside>
        <Stack gap="lg">
          <Stack className="shop-thread" gap="lg">
            <Cluster gap="md">
              <Avatar name={s.customer} decorative />
              <Stack gap="xs">
                <strong>{s.customer}</strong>
                <span className="demo-caption">{s.received(id)}</span>
              </Stack>
            </Cluster>
            <h2 className="shop-heading">{s.ticketTitle}</h2>
            <p>{s.message}</p>
          </Stack>
          <Panel className="shop-compose" label={s.yourRequest}>
            <Stack gap="lg">
              {mode === "agui" && phase === "idle" && (
                <Stack gap="sm">
                  <strong>{s.guess}</strong>
                  <Cluster gap="sm" role="group" aria-label={s.guessLabel}>
                    {(["billing", "technical-support"] as const).map((team) => (
                      <Button
                        key={team}
                        variant={guess === team ? "solid" : "outline"}
                        size="sm"
                        aria-pressed={guess === team}
                        onClick={() =>
                          setGuess(guess === team ? undefined : team)
                        }
                      >
                        {s.teams[team]}
                      </Button>
                    ))}
                  </Cluster>
                </Stack>
              )}
              {mode === "a2ui" && (
                <Select
                  label={s.requestLabel}
                  value={choose ? "choose" : "direct"}
                  disabled={phase !== "idle"}
                  onChange={(event) =>
                    setChoose(event.currentTarget.value === "choose")
                  }
                  options={[
                    { value: "direct", label: s.direct },
                    { value: "choose", label: s.choose },
                  ]}
                />
              )}
              {phase !== "idle" && (
                <blockquote className="demo-quote">
                  {choose && mode === "a2ui" ? s.chooseRequest : s.request}
                </blockquote>
              )}
              <Stack direction="inline" gap="sm" wrap>
                {(phase === "idle" || phase === "receiving") && (
                  <Button
                    onClick={() => void run()}
                    disabled={phase !== "idle"}
                  >
                    {phase === "receiving" ? s.preparing : s.run}
                  </Button>
                )}
                <Button variant="outline" onClick={reset}>
                  {s.reset}
                </Button>
              </Stack>
            </Stack>
          </Panel>
          {phase !== "idle" && (
            <Panel
              ref={assistant}
              tabIndex={-1}
              className="shop-assistant"
              label={s.conversation}
            >
              <Stack gap="md">
                {mode === "agui" ? (
                  <>
                    {!notice && <p>{view.step || view.reply || s.start}</p>}
                    {view.call?.complete &&
                      view.state.proposedTeamId &&
                      phase !== "done" && (
                        <Panel label={s.reviewCard}>
                          <Stack gap="md">
                            {guess && (
                              <p className="demo-note">
                                {guess === view.state.proposedTeamId
                                  ? s.sameGuess
                                  : s.otherGuess(s.teams[guess])}
                              </p>
                            )}
                            <p>
                              {s.current}: {s.teams[view.state.currentTeamId]}
                              <br />
                              {s.proposed}:{" "}
                              <strong>
                                {s.teams[view.state.proposedTeamId]}
                              </strong>
                            </p>
                            <Stack direction="inline" gap="sm" wrap>
                              <Button
                                disabled={busy}
                                onClick={() =>
                                  void decide("save_assignment", {
                                    ticketId: JSON.parse(view.call!.args)
                                      .ticketId,
                                    teamId: view.state.proposedTeamId,
                                  })
                                }
                              >
                                {s.save}
                              </Button>
                              <Button
                                disabled={busy}
                                variant="outline"
                                onClick={() =>
                                  void decide("discard_assignment", {})
                                }
                              >
                                {s.discard}
                              </Button>
                            </Stack>
                          </Stack>
                        </Panel>
                      )}
                  </>
                ) : surface ? (
                  <A2UIRenderer
                    surface={surface}
                    busy={busy || phase === "done"}
                    onAction={userAction}
                    onEdit={(path, value) => {
                      if (!surfaceRef.current || phase !== "review") return;
                      const next = {
                        ...surfaceRef.current,
                        data: writePath(surfaceRef.current.data, path, value),
                      };
                      surfaceRef.current = next;
                      setSurface(next);
                      log(s.localEdit, path, { path, value });
                    }}
                  />
                ) : (
                  phase === "receiving" && <p>{s.preparing}</p>
                )}
                {(phase === "saving" || notice) && (
                  <p
                    role="status"
                    className={
                      mode === "a2ui" && surface && notice
                        ? "uix-visually-hidden"
                        : undefined
                    }
                  >
                    {phase === "saving" ? s.saving : notice}
                  </p>
                )}
              </Stack>
            </Panel>
          )}
        </Stack>
      </div>

      {mode === "a2ui" && (
        <details>
          <summary>{s.editor}</summary>
          <Stack gap="md">
            <p>{s.editorHelp}</p>
            <Textarea
              className="demo-json"
              label={s.messageLabel}
              value={editor}
              rows={12}
              onChange={(event) => setEditor(event.currentTarget.value)}
              disabled={phase !== "review"}
            />
            <Button
              disabled={phase !== "review"}
              onClick={() => {
                try {
                  deliver(JSON.parse(editor));
                  setEditorNotice(s.applied);
                } catch {
                  setEditorNotice(s.invalid);
                }
              }}
            >
              {s.apply}
            </Button>
            {editorNotice && <p role="status">{editorNotice}</p>}
            <a href="/catalogs/ticket-ui.json" target="_blank" rel="noreferrer">
              {s.catalog}
            </a>
          </Stack>
        </details>
      )}
      <details>
        <summary>
          <span>{s.inspect}</span>{" "}
          <Badge>{s.messageCount(entries.length)}</Badge>
        </summary>
        <p>{s.inspectIntro}</p>
        <ol className="exchange">
          {entries.map((entry, index) => (
            <li key={index}>
              <details>
                <summary>
                  <span className="exchange-index" aria-hidden="true">
                    {index + 1}
                  </span>
                  <span className="exchange-direction">{entry.direction}</span>
                  <code>{entry.name}</code>
                </summary>
                <pre className="demo-call">
                  {JSON.stringify(entry.payload, null, 2)}
                </pre>
              </details>
            </li>
          ))}
        </ol>
        {surface && (
          <details>
            <summary>{s.dataModel}</summary>
            <pre className="demo-call">
              {JSON.stringify(surface.data, null, 2)}
            </pre>
          </details>
        )}
      </details>
      <p className="demo-caption">{s.local}</p>
    </Stack>
  );
}
export default function ChatDemo() {
  const s = useStrings();
  const [id, setId] = useState<TicketId>("T-104");
  return (
    <Stack gap="lg">
      <div className="music-inbox" role="group" aria-label={s.tickets}>
        {(["T-104", "T-105"] as const).map((key) => {
          const item = key === "T-104" ? s : s.playback;
          return (
            <button
              type="button"
              key={key}
              aria-pressed={key === id}
              onClick={() => setId(key)}
            >
              <Avatar decorative name={item.customer} />
              <span>
                <span className="demo-caption">
                  {item.customer} · {key}
                </span>
                <strong>{item.ticketTitle}</strong>
              </span>
            </button>
          );
        })}
      </div>
      <Tabs
        label={s.modes}
        tabs={[
          {
            id: "agui",
            label: s.fixed,
            content: <ProtocolDemo key={id + "agui"} id={id} mode="agui" />,
          },
          {
            id: "a2ui",
            label: s.a2ui,
            content: <ProtocolDemo key={id + "a2ui"} id={id} mode="a2ui" />,
          },
        ]}
      />
    </Stack>
  );
}
