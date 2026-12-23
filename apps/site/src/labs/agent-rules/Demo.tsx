import { useState } from "react";
import { Badge } from "@markusnisslconsulting/ui/components/Badge";
import { Columns } from "@markusnisslconsulting/ui/components/Columns";
import { Panel } from "@markusnisslconsulting/ui/components/Panel";
import { SegmentedControl } from "@markusnisslconsulting/ui/components/SegmentedControl";
import { Slider } from "@markusnisslconsulting/ui/components/Slider";
import { Stack } from "@markusnisslconsulting/ui/components/Stack";
import {
  decide,
  limitOn,
  paid,
  requestDays,
  rules,
  type RefundRequest,
  type RequestDay,
} from "./rules";
import { useStrings } from "./strings";
import "./lab.css";

export default function AgentRulesDemo() {
  const s = useStrings();
  const [request, setRequest] = useState<RefundRequest>({
    amount: 150,
    customer: "regular",
    day: "2026-12-03",
  });
  const change = (next: Partial<RefundRequest>) =>
    setRequest((current) => ({ ...current, ...next }));
  const decision = decide(request);
  const limit = limitOn(request.day);
  const otherDay = requestDays.find((day) => day !== request.day)!;
  const limits = [limitOn(requestDays[0]), limitOn(requestDays[1])] as const;
  const otherOutcome = decide({ ...request, day: otherDay }).outcome;

  return (
    <Stack gap="lg">
      <Columns min="md">
        <Panel label={s.proposalPanel} className="demo-task">
          <Stack gap="xs">
            <h2>{s.proposal(request.amount)}</h2>
            <p>{s.proposalReason(paid)}</p>
          </Stack>
          <Slider
            label={s.amount}
            min={10}
            max={300}
            step={10}
            value={request.amount}
            onValueChange={(amount) => change({ amount })}
          />
          <Stack gap="xs" align="start">
            <span className="uix-field-label" aria-hidden="true">
              {s.customer}
            </span>
            <SegmentedControl
              label={s.customer}
              value={request.customer}
              onValueChange={(customer) =>
                change({ customer: customer as RefundRequest["customer"] })
              }
              options={(["regular", "new"] as const).map((value) => ({
                value,
                label: s.customers[value],
              }))}
            />
          </Stack>
          <Stack gap="xs" align="start">
            <span className="uix-field-label" aria-hidden="true">
              {s.day}
            </span>
            <SegmentedControl
              label={s.day}
              value={request.day}
              onValueChange={(day) => change({ day: day as RequestDay })}
              options={requestDays.map((value) => ({
                value,
                label: s.days[value],
              }))}
            />
          </Stack>
        </Panel>
        <Panel label={s.decisionPanel} className="demo-task">
          <div
            role="status"
            className="rule-decision"
            data-outcome={decision.outcome}
          >
            <strong className="demo-metric">
              {s.outcomes[decision.outcome]}
            </strong>
            <p>{s.because[decision.rule](request.amount, paid, limit)}</p>
            <p>{s.next[decision.outcome]}</p>
          </div>
          <Stack gap="sm">
            <h3 className="rule-heading">{s.rulesHeading}</h3>
            <ol className="rule-list">
              {rules.map((rule, index) => {
                const decides = index === decision.index;
                return (
                  <li key={rule.id} aria-current={decides || undefined}>
                    <span>{s.rules[rule.id](paid, limit)}</span>
                    <Badge tone={decides ? "accent" : "neutral"}>
                      {decides
                        ? s.decides
                        : index < decision.index
                          ? s.passed
                          : s.skipped}
                    </Badge>
                  </li>
                );
              })}
            </ol>
          </Stack>
        </Panel>
      </Columns>
      <Panel label={s.versionHeading} className="demo-task">
        <p>
          <strong>
            {s.version(
              otherDay,
              otherOutcome,
              limitOn(otherDay),
              otherOutcome !== decision.outcome,
            )}
          </strong>
        </p>
        <p className="demo-caption">{s.versionNote(...limits)}</p>
      </Panel>
      <p className="demo-caption">{s.method}</p>
    </Stack>
  );
}
