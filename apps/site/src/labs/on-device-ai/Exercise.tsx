import { StatusPill } from "@markusnisslconsulting/ui/components/StatusPill";
import { Cluster } from "@markusnisslconsulting/ui/components/Cluster";
import type { ReactNode } from "react";
import { Panel } from "@markusnisslconsulting/ui/components/Panel";
import { useStrings } from "./strings";
import { useEffect, useRef, useState } from "react";
type Availability =
  "unavailable" | "downloadable" | "downloading" | "available";
type ApiState = Availability | "absent" | "checking" | "failed";
export function useAvailability(
  name: string,
  check: () => Promise<Availability>,
  busy: boolean,
) {
  const [state, setState] = useState<ApiState>("checking");
  const checked = useRef<typeof check | null>(null);
  // Creating an instance can finish a download, so ask again after each run.
  useEffect(() => {
    if (busy) return;
    let active = true;
    async function probe() {
      // A repeated check keeps the last answer, or it would disable the button in use.
      if (checked.current !== check) setState("checking");
      checked.current = check;
      if (!(name in self)) {
        setState("absent");
        return;
      }
      try {
        const result = await check();
        if (active) setState(result);
      } catch {
        if (active) setState("failed");
      }
    }
    void probe();
    return () => {
      active = false;
    };
  }, [name, check, busy]);
  return state;
}
export const usable = (state: ApiState) =>
  ["available", "downloadable", "downloading"].includes(state);
/** Each operation owns its progress/error and destroys its instance on every exit. */
export function useOperation() {
  const s = useStrings();
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState("");
  const resources = useRef(new Set<{ destroy(): void }>());
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    const active = resources.current;
    return () => {
      mounted.current = false;
      for (const item of active) item.destroy();
      active.clear();
    };
  }, []);
  const track = <T extends { destroy(): void }>(resource: T): T => {
    if (!mounted.current) {
      resource.destroy();
      throw new Error("Operation ended with the page.");
    }
    resources.current.add(resource);
    return resource;
  };
  const monitor = (target: EventTarget) =>
    target.addEventListener("downloadprogress", (event) => {
      setProgress(Math.round((event as ProgressEvent).loaded * 100));
    });
  async function run(task: () => Promise<void>) {
    setBusy(true);
    setError("");
    setProgress(null);
    try {
      await task();
    } catch (caught) {
      if (mounted.current)
        setError(caught instanceof Error ? caught.message : s.error);
    } finally {
      for (const resource of resources.current) resource.destroy();
      resources.current.clear();
      if (mounted.current) {
        setBusy(false);
        setProgress(null);
      }
    }
  }
  return {
    busy,
    progress,
    error,
    run,
    track,
    monitor,
    clearError: () => setError(""),
  };
}
export function OperationStatus({
  operation,
}: {
  operation: ReturnType<typeof useOperation>;
}) {
  const s = useStrings();
  return (
    <>
      {operation.progress !== null && (
        <p role="status">{s.progress(operation.progress)}</p>
      )}
      {operation.error && <p role="alert">{operation.error}</p>}
    </>
  );
}
export function Result({ label, value }: { label: string; value: string }) {
  return (
    <Panel label={label}>
      <pre className="demo-call" aria-live="polite">
        {value}
      </pre>
    </Panel>
  );
}

export function Exercise({
  title,
  sample,
  api,
  state,
  children,
}: {
  title: string;
  sample: string;
  api: string;
  state: ApiState;
  children: ReactNode;
}) {
  const s = useStrings();
  return (
    <Panel className="demo-exercise">
      <div className="demo-task">
        <Cluster justify="between" gap="sm">
          <code className="demo-api">{api}</code>
          <StatusPill
            tone={state === "available" ? "ok" : usable(state) ? "warn" : "off"}
          >
            {s.state[state]}
          </StatusPill>
        </Cluster>
        <h2>{title}</h2>
        {children}
      </div>
      <details>
        <summary>{s.example}</summary>
        <pre className="demo-call">{sample}</pre>
        <p className="demo-caption">{s.sampleNote}</p>
      </details>
    </Panel>
  );
}
