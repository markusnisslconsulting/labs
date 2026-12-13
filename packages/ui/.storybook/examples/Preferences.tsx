import { useId, useState } from "react";
import { Badge } from "../../src/components/Badge";
import { Button } from "../../src/components/Button";
import { Card } from "../../src/components/Card";
import { Checkbox } from "../../src/components/Checkbox";
import { Panel } from "../../src/components/Panel";
import { SegmentedControl } from "../../src/components/SegmentedControl";
import { Stack } from "../../src/components/Stack";

export function Preferences() {
  const title = useId();
  const [surface, setSurface] = useState("panel");
  const [reminders, setReminders] = useState(false);

  const heading = <h2 id={title}>Coffee with Markus</h2>;
  const reset = (
    <Button size="sm" variant="outline" onClick={() => setReminders(false)}>
      Reset preference
    </Button>
  );
  const preference = (
    <Checkbox
      label="Workshop reminders"
      hint="One hour before the start. No messages are sent."
      checked={reminders}
      onCheckedChange={setReminders}
    />
  );
  const status = (
    <Badge role="status" tone={reminders ? "success" : "neutral"}>
      Reminders are {reminders ? "on" : "off"}.
    </Badge>
  );

  const body = (
    <Stack align="start" gap="lg">
      {preference}
      {reset}
    </Stack>
  );

  return (
    <Stack gap="lg">
      <SegmentedControl
        label="Workshop layout"
        value={surface}
        onValueChange={setSurface}
      >
        <SegmentedControl.Option value="panel">Panel</SegmentedControl.Option>
        <SegmentedControl.Option value="card">Card</SegmentedControl.Option>
      </SegmentedControl>
      {surface === "panel" ? (
        <Panel aria-labelledby={title} style={{ paddingBlock: 0 }}>
          <Panel.Header
            actions={status}
            style={{ paddingBlock: "var(--uix-gap-lg)", marginBlockEnd: 0 }}
          >
            {heading}
          </Panel.Header>
          <Panel.Body style={{ paddingBlock: "var(--uix-gap-xl)" }}>
            {body}
          </Panel.Body>
        </Panel>
      ) : (
        <Card aria-labelledby={title}>
          <Card.Header actions={status}>{heading}</Card.Header>
          <Card.Body>{body}</Card.Body>
        </Card>
      )}
    </Stack>
  );
}
