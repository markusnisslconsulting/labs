import { Tabs } from "@labs/ui/components/Tabs";
import { Avatar } from "@labs/ui/components/Avatar";
import lamp from "./lamp.svg";
import { Cluster } from "@labs/ui/components/Cluster";
import { Button } from "@labs/ui/components/Button";
import { Stack } from "@labs/ui/components/Stack";
import { TextField } from "@labs/ui/components/TextField";
import { Textarea } from "@labs/ui/components/Textarea";
import { Select } from "@labs/ui/components/Select";
import { Checkbox } from "@labs/ui/components/Checkbox";
import { useCallback, useMemo, useState } from "react";
import { useStrings } from "./strings";

import {
  Exercise,
  OperationStatus,
  Result,
  usable,
  useAvailability,
  useOperation,
} from "./Exercise";
import { ReplyEditor } from "./ReplyEditor";
const detectorAvailability = () => LanguageDetector.availability();
export default function OnDeviceDemo() {
  const s = useStrings();
  const [message, setMessage] = useState(s.defaultMessage);
  const [source, setSource] = useState("de");
  const [translation, setTranslation] = useState("");
  const [detected, setDetected] = useState("");
  const pair = useMemo(
    () => ({ sourceLanguage: source, targetLanguage: "en" }),
    [source],
  );
  const checkPair = useCallback(() => Translator.availability(pair), [pair]);
  const translationState = useAvailability("Translator", checkPair);
  const detectionState = useAvailability(
    "LanguageDetector",
    detectorAvailability,
  );
  const translationOp = useOperation();
  const detectionOp = useOperation();

  return (
    <Stack gap="lg">
      <div className="shop-split">
        <aside className="shop-case" aria-label="Order details">
          <img className="shop-art" src={lamp} alt="" />
          <Stack gap="lg" className="shop-info">
            <Stack gap="xs">
              <span className="demo-caption">Order #4711</span>
              <h2 className="shop-heading">Alba table lamp</h2>
              <p className="demo-caption">Terracotta · 1 item</p>
            </Stack>
            <Cluster gap="md">
              <Avatar name="Lena Meier" decorative />
              <strong>Lena Meier</strong>
            </Cluster>
            <ol className="shipment">
              <li>
                Damage reported<span>Monday</span>
              </li>
              <li>
                Replacement approved<span>Tuesday</span>
              </li>
              <li>
                Shipped by express<span>Tracking #88231</span>
              </li>
            </ol>
          </Stack>
        </aside>
        <Tabs className="shop-tools" defaultValue="translate">
          <Tabs.List aria-label="Message tools">
            <Tabs.Tab value="translate">Translate</Tabs.Tab>
            <Tabs.Tab value="detect">Detect</Tabs.Tab>
            <Tabs.Tab value="summary">Summarize</Tabs.Tab>
            <Tabs.Tab value="extract">Extract</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="translate" keepMounted>
            <Exercise
              title={s.translation}
              sample={s.extractionMessage}
              api={s.names.translator}
              state={translationState}
            >
              <Textarea
                label={s.message}
                value={message}
                disabled={translationOp.busy || detectionOp.busy}
                onChange={(event) => {
                  setMessage(event.target.value);
                  setTranslation("");
                  setDetected("");
                }}
              />
              <TextField
                label={s.source}
                hint={s.sourceHint}
                value={source}
                disabled={translationOp.busy || detectionOp.busy}
                onChange={(event) => {
                  setSource(event.target.value);
                  setTranslation("");
                }}
              />

              <Button
                disabled={
                  translationOp.busy ||
                  detectionOp.busy ||
                  !message.trim() ||
                  (source !== "en" && !usable(translationState))
                }
                onClick={() =>
                  translationOp.run(async () => {
                    setTranslation("");
                    if (source === "en") {
                      setTranslation(message);
                      return;
                    }
                    const translator = translationOp.track(
                      await Translator.create({
                        ...pair,
                        monitor: translationOp.monitor,
                      }),
                    );
                    setTranslation(await translator.translate(message));
                  })
                }
              >
                {translationOp.busy ? s.working : s.translate}
              </Button>
              <OperationStatus operation={translationOp} />
              {translation && (
                <Result label={s.translationResult} value={translation} />
              )}
              {source === "en" && translation && <p>{s.alreadyEnglish}</p>}
              {translation && <p className="demo-note">{s.translationCheck}</p>}
            </Exercise>
          </Tabs.Panel>
          <Tabs.Panel value="detect" keepMounted>
            <Exercise
              title={s.detection}
              sample={s.sampleDetection}
              api={s.names.detector}
              state={detectionState}
            >
              <Stack gap="sm">
                <strong>{s.sharedMessage}</strong>
                <blockquote className="demo-quote">{message}</blockquote>
              </Stack>
              <p className="demo-caption">{s.detectionIntro}</p>

              <Button
                disabled={
                  !usable(detectionState) ||
                  detectionOp.busy ||
                  translationOp.busy ||
                  !message.trim()
                }
                onClick={() =>
                  detectionOp.run(async () => {
                    setDetected("");
                    setTranslation("");
                    const detector = detectionOp.track(
                      await LanguageDetector.create({
                        monitor: detectionOp.monitor,
                      }),
                    );
                    const [best] = await detector.detect(message);
                    if (
                      !best?.detectedLanguage ||
                      best.detectedLanguage === "und"
                    )
                      throw new Error(s.undetermined);
                    setDetected(
                      s.detected(best.detectedLanguage, best.confidence),
                    );
                    setSource(best.detectedLanguage);
                  })
                }
              >
                {detectionOp.busy ? s.working : s.detect}
              </Button>
              <OperationStatus operation={detectionOp} />
              {detected && (
                <Result label={s.detectionResult} value={detected} />
              )}
            </Exercise>
          </Tabs.Panel>
          <Tabs.Panel value="summary" keepMounted>
            <SummaryExample />
          </Tabs.Panel>
          <Tabs.Panel value="extract" keepMounted>
            <ExtractionExample translation={translation} />
          </Tabs.Panel>
        </Tabs>
      </div>
      <ReplyEditor />
    </Stack>
  );
}

function SummaryExample() {
  const s = useStrings();
  const [thread, setThread] = useState(s.thread);
  const [type, setType] =
    useState<NonNullable<SummarizerCreateOptions["type"]>>("key-points");
  const [stream, setStream] = useState(false);
  const [result, setResult] = useState("");
  const [quota, setQuota] = useState("");
  const options = useMemo(
    () =>
      ({
        type,
        format: "plain-text",
        length: "short",
        expectedInputLanguages: ["en"],
        outputLanguage: "en",
      }) as const,
    [type],
  );
  const check = useCallback(() => Summarizer.availability(options), [options]);
  const state = useAvailability("Summarizer", check);
  const operation = useOperation();
  return (
    <Exercise
      title={s.summary}
      sample={s.sampleSummary}
      api={s.names.summarizer}
      state={state}
    >
      <Textarea
        label={s.threadLabel}
        value={thread}
        rows={6}
        disabled={operation.busy}
        onChange={(event) => {
          setThread(event.target.value);
          setResult("");
          setQuota("");
        }}
      />
      <Select
        label={s.summaryType}
        value={type}
        options={s.summaryTypes}
        disabled={operation.busy}
        onChange={(event) => {
          setType(event.target.value as typeof type);
          setResult("");
        }}
      />
      <p className="demo-caption">{s.summaryOptions}</p>
      <Checkbox
        label={s.stream}
        checked={stream}
        onCheckedChange={setStream}
        disabled={operation.busy}
      />

      <Button
        disabled={!usable(state) || operation.busy || !thread.trim()}
        onClick={() =>
          operation.run(async () => {
            setResult("");
            setQuota("");
            const summarizer = operation.track(
              await Summarizer.create({
                ...options,
                monitor: operation.monitor,
              }),
            );
            const usage = await summarizer.measureInputUsage(thread);
            setQuota(s.quota(usage, summarizer.inputQuota));
            if (usage > summarizer.inputQuota) throw new Error(s.tooLong);
            if (stream) {
              const reader = summarizer.summarizeStreaming(thread).getReader();
              try {
                while (true) {
                  const chunk = await reader.read();
                  if (chunk.done) break;
                  setResult((text) => text + chunk.value);
                }
              } finally {
                reader.releaseLock();
              }
            } else {
              setResult(await summarizer.summarize(thread));
            }
          })
        }
      >
        {operation.busy ? s.working : s.summarize}
      </Button>
      <OperationStatus operation={operation} />
      {quota && <p>{quota}</p>}
      {result && <Result label={s.summaryResult} value={result} />}
      {result && <p className="demo-note">{s.summaryCheck}</p>}
    </Exercise>
  );
}

const promptOptions = {
  expectedInputs: [{ type: "text", languages: ["en"] }],
  expectedOutputs: [{ type: "text", languages: ["en"] }],
} satisfies LanguageModelCreateOptions;
const checkPrompt = () => LanguageModel.availability(promptOptions);
function ExtractionExample({ translation }: { translation: string }) {
  const s = useStrings();
  const [message, setMessage] = useState(s.extractionMessage);
  const [result, setResult] = useState("");
  const state = useAvailability("LanguageModel", checkPrompt);
  const operation = useOperation();
  return (
    <Exercise
      title={s.extraction}
      sample={JSON.stringify(
        { orderNumber: "4711", issue: s.sampleIssue },
        null,
        2,
      )}
      api={s.names.prompt}
      state={state}
    >
      {translation && translation !== message && (
        <Button
          variant="outline"
          size="sm"
          disabled={operation.busy}
          onClick={() => {
            setMessage(translation);
            setResult("");
          }}
        >
          Use latest translation
        </Button>
      )}
      <Textarea
        rows={5}
        label={s.extractionInput}
        value={message}
        disabled={operation.busy}
        onChange={(event) => {
          setMessage(event.target.value);
          setResult("");
        }}
      />

      <Button
        disabled={!usable(state) || operation.busy || !message.trim()}
        onClick={() =>
          operation.run(async () => {
            setResult("");
            const session = operation.track(
              await LanguageModel.create({
                ...promptOptions,
                monitor: operation.monitor,
              }),
            );
            const raw = await session.prompt(
              `Extract the order number and describe the issue in English.
Use an empty string for a field that is missing.
Message: ${message}`,
              {
                responseConstraint: {
                  type: "object",
                  properties: {
                    orderNumber: { type: "string" },
                    issue: { type: "string" },
                  },
                  required: ["orderNumber", "issue"],
                  additionalProperties: false,
                },
              },
            );
            setResult(JSON.stringify(JSON.parse(raw), null, 2));
          })
        }
      >
        {operation.busy ? s.working : s.extract}
      </Button>
      <OperationStatus operation={operation} />
      {result && <Result label={s.extracted} value={result} />}
      {result && <p className="demo-note">{s.extractionCheck}</p>}
    </Exercise>
  );
}
