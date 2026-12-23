import { useState } from "react";
import { Alert } from "@markusnisslconsulting/ui/components/Alert";
import { Badge } from "@markusnisslconsulting/ui/components/Badge";
import { Columns } from "@markusnisslconsulting/ui/components/Columns";
import { Field } from "@markusnisslconsulting/ui/components/Field";
import { Panel } from "@markusnisslconsulting/ui/components/Panel";
import { Section } from "@markusnisslconsulting/ui/components/Section";
import { SegmentedControl } from "@markusnisslconsulting/ui/components/SegmentedControl";
import { Slider } from "@markusnisslconsulting/ui/components/Slider";
import { Stack } from "@markusnisslconsulting/ui/components/Stack";
import { Steps } from "@markusnisslconsulting/ui/components/Steps";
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

const severities = {
  allowed: "success",
  person: "warning",
  refused: "danger",
} as const;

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
        <Panel label={s.proposalPanel}>
          <Section
            title={s.proposal(request.amount)}
            description={s.proposalReason(paid)}
          >
            <Slider
              label={s.amount}
              min={10}
              max={300}
              step={10}
              value={request.amount}
              onValueChange={(amount) => change({ amount })}
            />
            <Field label={s.customer} nameBy="aria">
              {({ control }) => (
                <SegmentedControl
                  {...control}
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
              )}
            </Field>
            <Field label={s.day} nameBy="aria">
              {({ control }) => (
                <SegmentedControl
                  {...control}
                  label={s.day}
                  value={request.day}
                  onValueChange={(day) => change({ day: day as RequestDay })}
                  options={requestDays.map((value) => ({
                    value,
                    label: s.days[value],
                  }))}
                />
              )}
            </Field>
          </Section>
        </Panel>
        <Panel label={s.decisionPanel}>
          <Stack gap="lg">
            <Alert
              severity={severities[decision.outcome]}
              role="status"
              title={
                <span className="demo-metric">
                  {s.outcomes[decision.outcome]}
                </span>
              }
            >
              <p>{s.because[decision.rule](request.amount, paid, limit)}</p>
              <p>{s.next[decision.outcome]}</p>
            </Alert>
            <Section title={s.rulesHeading}>
              <Steps>
                {rules.map((rule, index) => {
                  const decides = index === decision.index;
                  return (
                    <Steps.Item
                      key={rule.id}
                      aria-current={decides || undefined}
                      title={s.rules[rule.id](paid, limit)}
                    >
                      <Badge tone={decides ? "accent" : "neutral"}>
                        {decides
                          ? s.decides
                          : index < decision.index
                            ? s.passed
                            : s.skipped}
                      </Badge>
                    </Steps.Item>
                  );
                })}
              </Steps>
            </Section>
          </Stack>
        </Panel>
      </Columns>
      <Panel label={s.versionHeading}>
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
