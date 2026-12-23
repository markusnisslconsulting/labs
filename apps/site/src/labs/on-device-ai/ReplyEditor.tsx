import { useCallback, useRef, useState } from "react";
import { Button } from "@markusnisslconsulting/ui/components/Button";
import { Cluster } from "@markusnisslconsulting/ui/components/Cluster";
import { Select } from "@markusnisslconsulting/ui/components/Select";
import { Stack } from "@markusnisslconsulting/ui/components/Stack";
import { Tabs } from "@markusnisslconsulting/ui/components/Tabs";
import { Textarea } from "@markusnisslconsulting/ui/components/Textarea";
import {
  Exercise,
  OperationStatus,
  useAvailability,
  useOperation,
  usable,
} from "./Exercise";
import { useStrings } from "./strings";

const language = { expectedInputLanguages: ["en"] } as const;
const english = {
  ...language,
  format: "plain-text",
  outputLanguage: "en",
} as const;
const tools = ["writer", "rewriter", "proofreader"] as const;
type Tool = (typeof tools)[number];
type Suggestion = {
  text: string;
  changes?: Array<{ before: string; after: string }>;
};

export function ReplyEditor() {
  const s = useStrings();
  const [tool, setTool] = useState<Tool>("writer");
  const [draft, setDraft] = useState(s.draft);
  const [brief, setBrief] = useState(s.brief);
  const [tone, setTone] = useState<RewriteOptions["tone"]>("more-formal");
  const [proposal, setProposal] = useState<Suggestion>();
  const op = useOperation();
  const check = useCallback(() => {
    if (tool === "writer") return Writer.availability(english);
    if (tool === "rewriter") return Rewriter.availability({ ...english, tone });
    return Proofreader.availability(language);
  }, [tool, tone]);
  const api = s.names[tool];
  const state = useAvailability(api, check, op.busy);
  const draftField = useRef<HTMLTextAreaElement>(null);
  const suggestButton = useRef<HTMLButtonElement>(null);
  const copy = s.writing[tool];
  function updateDraft(text: string) {
    op.clearError();
    setDraft(text);
    setProposal(undefined);
  }
  async function suggest() {
    setProposal(undefined);
    const monitor = op.monitor;
    if (tool === "writer") {
      const session = op.track(await Writer.create({ ...english, monitor }));
      setProposal({ text: await session.write(brief) });
    } else if (tool === "rewriter") {
      const session = op.track(
        await Rewriter.create({ ...english, tone, monitor }),
      );
      setProposal({ text: await session.rewrite(draft) });
    } else {
      const session = op.track(
        await Proofreader.create({ ...language, monitor }),
      );
      const result = await session.proofread(draft);
      setProposal({
        text: result.correctedInput,
        changes: result.corrections.map(
          ({ startIndex, endIndex, correction }) => ({
            before: draft.slice(startIndex, endIndex),
            after: correction,
          }),
        ),
      });
    }
  }
  return (
    <div className="shop-split reply-editor">
      <Stack className="shop-case shop-info" gap="md">
        <h2 className="shop-heading">{s.reply.title}</h2>
        <Textarea
          ref={draftField}
          label={s.reply.draft}
          hint={draft === s.draft ? s.reply.draftHint : undefined}
          rows={8}
          disabled={op.busy}
          value={draft}
          onChange={(event) => updateDraft(event.target.value)}
        />
        <Cluster justify="between" gap="sm">
          <span className="demo-caption">{s.reply.local}</span>
          <Button
            size="sm"
            variant="outline"
            disabled={op.busy}
            onClick={() => updateDraft(s.draft)}
          >
            {s.reply.reset}
          </Button>
        </Cluster>
      </Stack>
      <Tabs
        className="shop-tools reply-tools"
        value={tool}
        onValueChange={(value) => {
          setTool(value as Tool);
          setProposal(undefined);
          op.clearError();
        }}
      >
        <Tabs.List aria-label={s.reply.tools}>
          {tools.map((id) => (
            <Tabs.Tab value={id} key={id} disabled={op.busy}>
              {s.names[id]}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        {tools.map((id) => (
          <Tabs.Panel key={id} value={id}>
            {id === tool && (
              <Exercise
                title={copy.title}
                api={api}
                state={state}
                sample={copy.sample}
              >
                {tool === "writer" && (
                  <Textarea
                    label={s.reply.brief}
                    rows={4}
                    value={brief}
                    disabled={op.busy}
                    onChange={(event) => {
                      op.clearError();
                      setBrief(event.target.value);
                      setProposal(undefined);
                    }}
                  />
                )}
                {tool === "rewriter" && (
                  <Select
                    label={s.reply.tone}
                    options={s.tones}
                    value={tone}
                    disabled={op.busy}
                    onChange={(event) => {
                      op.clearError();
                      setTone(event.target.value as RewriteOptions["tone"]);
                      setProposal(undefined);
                    }}
                  />
                )}
                {tool === "proofreader" && <p>{s.reply.proofread}</p>}
                <Button
                  ref={suggestButton}
                  loading={op.busy}
                  disabled={
                    !usable(state) ||
                    !(tool === "writer" ? brief : draft).trim()
                  }
                  onClick={() => void op.run(suggest)}
                >
                  {op.busy ? s.working : copy.action}
                </Button>
                <OperationStatus operation={op} />
                {proposal && (
                  <Stack gap="md" className="demo-note">
                    <strong role="status">
                      {proposal.text === draft
                        ? s.reply.unchanged
                        : s.reply.suggested}
                    </strong>
                    {proposal.changes?.map(({ before, after }, i) => (
                      <span key={i}>
                        <del>{before}</del> → <ins>{after}</ins>
                      </span>
                    ))}
                    {proposal.text !== draft && (
                      <>
                        <p className="reply-text">{proposal.text}</p>
                        <Cluster gap="md">
                          <Button
                            disabled={!proposal.text.trim()}
                            onClick={() => {
                              updateDraft(proposal.text);
                              // Both review buttons disappear with the click.
                              draftField.current?.focus();
                            }}
                          >
                            {s.reply.apply}
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() => {
                              setProposal(undefined);
                              suggestButton.current?.focus();
                            }}
                          >
                            {s.reply.dismiss}
                          </Button>
                        </Cluster>
                      </>
                    )}
                  </Stack>
                )}
              </Exercise>
            )}
          </Tabs.Panel>
        ))}
      </Tabs>
    </div>
  );
}
