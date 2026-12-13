import { StockOverview, INITIAL_STOCK } from "./StockOverview";
import { Cluster } from "@labs/ui/components/Cluster";
import { Columns } from "@labs/ui/components/Columns";
import { Badge } from "@labs/ui/components/Badge";
import { Stack } from "@labs/ui/components/Stack";
import { Button } from "@labs/ui/components/Button";
import { Panel } from "@labs/ui/components/Panel";
import { TextField } from "@labs/ui/components/TextField";
import { Textarea } from "@labs/ui/components/Textarea";
import { Select } from "@labs/ui/components/Select";
import { useCallback, useEffect, useRef, useState } from "react";
import { createDesk, reorderPointToolDescriptor } from "@labs/reorder-desk";
import { useStrings } from "./strings";

const START_ROWS = [{ sku: "4711", name: "Filter coffee 500 g", units: 800 }];
const DEFAULT_ARGS = JSON.stringify({ sku: "4711", units: 900 });
type Mode = "javascript" | "form" | "autosubmit";
type Source = "form" | "tool" | "direct";
type AgentSubmitEvent = SubmitEvent & {
  agentInvoked?: boolean;
  respondWith(result: Promise<string>): void;
};

export default function WebMcpDemo() {
  const s = useStrings();
  const [stock, setStock] = useState(INITIAL_STOCK);
  const [rows, setRows] = useState(START_ROWS);
  const [desk] = useState(() => createDesk(START_ROWS, setRows));
  const [mode, setMode] = useState<Mode>("javascript");
  const [enabled, setEnabled] = useState(true);
  const [registration, setRegistration] = useState(s.checking);
  const [preset, setPreset] = useState("valid");
  const [custom, setCustom] = useState(DEFAULT_ARGS);
  const examples = [
    { value: "valid", label: s.valid, args: DEFAULT_ARGS },
    {
      value: "match",
      label: s.match,
      args: JSON.stringify({ sku: "4711", units: stock }),
    },
    {
      value: "unknown",
      label: s.unknown,
      args: JSON.stringify({ sku: "9999", units: 900 }),
    },
    {
      value: "negative",
      label: s.negative,
      args: JSON.stringify({ sku: "4711", units: -1 }),
    },
    { value: "custom", label: s.custom, args: custom },
  ];
  const args = examples.find((example) => example.value === preset)!.args;
  const editor = useRef<HTMLDetailsElement>(null);
  const [error, setError] = useState("");
  const [tool, setTool] = useState<DiscoveredTool>();
  const [pending, setPending] = useState(false);
  const [history, setHistory] = useState<
    Array<{
      source: Source;
      input: Record<string, unknown>;
      result:
        | { ok: true; previousUnits: number; units: number }
        | { ok: false; error: string };
    }>
  >([]);
  const [trace, ...earlier] = history;
  const form = useRef<HTMLFormElement>(null);
  const apply = useCallback(
    (input: Record<string, unknown>, source: Source) => {
      const raw = desk.setReorderPoint(input);
      const result = JSON.parse(raw);
      setHistory((items) => [{ source, input, result }, ...items].slice(0, 20));
      return raw;
    },
    [desk],
  );

  useEffect(() => {
    const element = form.current!;
    const submit = (event: SubmitEvent) => {
      event.preventDefault();
      const fields = new FormData(element);
      const input = {
        sku: fields.get("sku"),
        units: Number(fields.get("units")),
      };
      const agentEvent = event as AgentSubmitEvent;
      const result = apply(input, agentEvent.agentInvoked ? "tool" : "form");
      if (agentEvent.agentInvoked)
        agentEvent.respondWith(Promise.resolve(result));
    };
    element.addEventListener("submit", submit);
    const controller = new AbortController();
    let active = true;
    async function register() {
      const context = document.modelContext;
      setTool(undefined);
      if (!enabled) {
        setRegistration(s.removed);
        return;
      }
      if (!context) {
        setRegistration(s.absent);
        return;
      }
      setRegistration(s.checking);
      try {
        if (mode === "javascript") {
          await context.registerTool(
            {
              ...reorderPointToolDescriptor(desk),
              execute: (input) => apply(input, "tool"),
            },
            { signal: controller.signal },
          );
        } else {
          element.setAttribute("toolname", "set_reorder_point");
          element.setAttribute(
            "tooldescription",
            reorderPointToolDescriptor(desk).description,
          );
          if (mode === "autosubmit") element.setAttribute("toolautosubmit", "");
        }
        // Annotated forms can appear after the first discovery call.
        const discover = async () => {
          try {
            const tools = await context.getTools?.();
            if (!active) return;
            const found = tools?.find(
              (item) => item.name === "set_reorder_point",
            );
            setTool(found);
            setRegistration(tools && !found ? s.missing : s.registered);
          } catch (reason) {
            if (active) {
              setTool(undefined);
              setRegistration(s.failed(String(reason)));
            }
          }
        };
        context.addEventListener("toolchange", discover, {
          signal: controller.signal,
        });
        await discover();
      } catch (caught) {
        if (active) setRegistration(s.failed(String(caught)));
      }
    }
    void register();
    return () => {
      active = false;
      controller.abort();
      element.removeEventListener("submit", submit);
      for (const attribute of ["toolname", "tooldescription", "toolautosubmit"])
        element.removeAttribute(attribute);
    };
  }, [apply, desk, mode, enabled, s]);

  async function call(path: "direct" | "native" | "simulate") {
    let input: Record<string, unknown>;
    try {
      input = JSON.parse(args);
      if (!input || typeof input !== "object" || Array.isArray(input))
        throw new Error(s.invalid);
    } catch {
      setError(s.invalid);
      return;
    }
    setError("");
    if (path === "direct") {
      apply(input, "direct");
      return;
    }
    if (path === "simulate") {
      const element = form.current!;
      const { sku, units } = input;
      if (
        typeof sku !== "string" ||
        !sku ||
        typeof units !== "number" ||
        !Number.isSafeInteger(units) ||
        units < 0
      ) {
        setError(s.simulationInvalid);
        return;
      }
      const skuField = element.elements.namedItem("sku") as HTMLInputElement;
      const unitsField = element.elements.namedItem(
        "units",
      ) as HTMLInputElement;
      skuField.value = sku;
      unitsField.value = String(units);
      if (mode === "autosubmit") element.requestSubmit();
      else unitsField.focus();
      return;
    }
    const context = document.modelContext;
    if (!tool || !context?.executeTool) return;
    setPending(true);
    try {
      await context.executeTool(tool, input);
    } catch (reason) {
      setError(String(reason));
    } finally {
      setPending(false);
    }
  }
  const point = rows[0]!.units;
  const canInvoke = tool && document.modelContext?.executeTool;
  const simulate = !canInvoke && enabled && mode !== "javascript";
  const description =
    mode === "javascript"
      ? s.javascriptNote
      : mode === "form"
        ? s.formNote
        : s.autoNote;
  const schema =
    tool ??
    (mode === "javascript" ? reorderPointToolDescriptor(desk) : undefined);

  return (
    <Stack gap="lg">
      <StockOverview available={stock} onStockChange={setStock} point={point}>
        <Button
          variant="outline"
          disabled={pending}
          onClick={() => {
            desk.reset();
            setStock(INITIAL_STOCK);
            form.current?.reset();
            setHistory([]);
            setCustom(DEFAULT_ARGS);
            setPreset("valid");
            if (editor.current) editor.current.open = false;
            setError("");
          }}
        >
          {s.reset}
        </Button>
      </StockOverview>
      <Columns min="lg">
        <Panel label={s.panel} className="demo-task">
          <h2>{s.formTitle}</h2>
          <form ref={form}>
            <Stack gap="lg">
              <TextField
                label={s.sku}
                name="sku"
                defaultValue="4711"
                required
              />
              <TextField
                label={s.threshold}
                name="units"
                type="number"
                min="0"
                step="1"
                defaultValue="1240"
                required
              />
              <p className="demo-caption">{s.localNote}</p>
              <Button type="submit">{s.save}</Button>
            </Stack>
          </form>
        </Panel>
        <Panel label={s.callHeading} className="demo-task">
          <h2>{s.callTitle}</h2>
          <Select
            label={s.preset}
            options={examples}
            value={preset}
            disabled={pending}
            onChange={(event) => {
              const next = event.target.value;
              setPreset(next);
              setError("");
              if (editor.current) editor.current.open = next === "custom";
            }}
          />
          <details ref={editor}>
            <summary>{s.edit}</summary>
            <Textarea
              className="demo-json"
              rows={3}
              label={s.arguments}
              value={args}
              disabled={pending}
              onChange={(event) => {
                setPreset("custom");
                setCustom(event.target.value);
                setError("");
              }}
            />
          </details>
          {error && <p role="alert">{error}</p>}
          <p className="demo-caption" role="status">
            {pending && mode === "form"
              ? s.pending
              : simulate
                ? s.simulationNote
                : canInvoke
                  ? s.nativeHelp
                  : s.callIntro}
          </p>
          <Cluster gap="md" className="demo-actions">
            {canInvoke && (
              <Button disabled={pending} onClick={() => void call("native")}>
                {pending && mode === "form" ? s.waiting : s.run}
              </Button>
            )}
            {simulate && (
              <Button onClick={() => void call("simulate")}>
                {mode === "form" ? s.simulate : s.simulateSubmit}
              </Button>
            )}
            <Button
              variant={canInvoke || simulate ? "link" : "solid"}
              disabled={pending}
              onClick={() => void call("direct")}
            >
              {canInvoke || simulate ? s.direct : s.localRun}
            </Button>
          </Cluster>
        </Panel>
      </Columns>
      {trace && (
        <Panel label={s.source[trace.source]}>
          <Stack gap="lg">
            <Stack gap="sm" role="status">
              <strong className="demo-metric">
                {trace.result.ok
                  ? s.units(trace.result.previousUnits) +
                    " → " +
                    s.units(trace.result.units)
                  : trace.input["sku"] !== "4711"
                    ? "Product not found"
                    : "Invalid reorder point"}
              </strong>
              <p>
                {!trace.result.ok &&
                  (trace.input["sku"] !== "4711"
                    ? "Only House Blend (4711) is in this shop. The reorder point stayed the same. "
                    : "Use a whole number of bags, zero or higher. The reorder point stayed the same. ")}
                {trace.result.ok &&
                  (stock === point
                    ? "Stock exactly matches the reorder point. That counts, so the alert is on."
                    : stock <= point
                      ? "Stock is at or below the reorder point. The shop needs more coffee."
                      : "Stock is above the reorder point. The shop has " +
                        (stock - point).toLocaleString("en-US") +
                        (stock - point === 1 ? " bag" : " bags") +
                        " to sell before the alert.")}
              </p>
            </Stack>
            <details>
              <summary>{s.result}</summary>
              <Columns min="lg">
                <div>
                  <strong>{s.inputTitle}</strong>
                  <pre className="demo-call">
                    {JSON.stringify(trace.input, null, 2)}
                  </pre>
                </div>
                <div>
                  <strong>{s.resultTitle}</strong>
                  <pre className="demo-call" data-testid="tool-result">
                    {JSON.stringify(trace.result, null, 2)}
                  </pre>
                </div>
              </Columns>
            </details>
            {earlier.length > 0 && (
              <details>
                <summary>
                  {s.log} ({earlier.length})
                </summary>
                <ol className="exchange">
                  {earlier.map((item, index) => (
                    <li key={JSON.stringify([earlier.length - index, item])}>
                      <details>
                        <summary>
                          <span className="exchange-index" aria-hidden="true">
                            {earlier.length - index}
                          </span>
                          <span className="exchange-direction">
                            {s.source[item.source]}
                          </span>
                          <code>
                            {item.result.ok
                              ? s.units(item.result.previousUnits) +
                                " → " +
                                s.units(item.result.units)
                              : item.result.error}
                          </code>
                        </summary>
                        <pre className="demo-call">
                          {JSON.stringify(
                            { input: item.input, result: item.result },
                            null,
                            2,
                          )}
                        </pre>
                      </details>
                    </li>
                  ))}
                </ol>
              </details>
            )}
          </Stack>
        </Panel>
      )}

      <details>
        <summary>{s.registration}</summary>
        <Columns min="lg" gap="xl">
          <Stack gap="md">
            <Select
              label={s.mode}
              disabled={pending}
              value={mode}
              options={s.modes}
              onChange={(event) => {
                setMode(event.target.value as Mode);
                setEnabled(true);
              }}
            />
            <p role="status">{registration}</p>
            <Button
              disabled={pending}
              variant="outline"
              onClick={() => setEnabled(!enabled)}
            >
              {enabled ? s.remove : s.restore}
            </Button>
          </Stack>
          <Stack gap="md" className="demo-caption">
            <Cluster>
              <Badge tone={tool ? "accent" : "neutral"}>
                {tool ? s.native : s.local}
              </Badge>
              <code>set_reorder_point</code>
            </Cluster>
            <p>{description}</p>
            {schema && (
              <details>
                <summary>{tool ? s.schema : s.preview}</summary>
                <p>{schema.description}</p>
                <pre className="demo-call">
                  {JSON.stringify(schema.inputSchema, null, 2)}
                </pre>
              </details>
            )}
          </Stack>
        </Columns>
      </details>
    </Stack>
  );
}
