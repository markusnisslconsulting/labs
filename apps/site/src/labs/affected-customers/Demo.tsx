import { useState } from "react";
import { Badge } from "@markusnisslconsulting/ui/components/Badge";
import { Cluster } from "@markusnisslconsulting/ui/components/Cluster";
import { Columns } from "@markusnisslconsulting/ui/components/Columns";
import { Panel } from "@markusnisslconsulting/ui/components/Panel";
import { SegmentedControl } from "@markusnisslconsulting/ui/components/SegmentedControl";
import { Select } from "@markusnisslconsulting/ui/components/Select";
import { Stack } from "@markusnisslconsulting/ui/components/Stack";
import {
  allLinks,
  compare,
  followLinks,
  markWords,
  partIds,
  partName,
  parts,
  searchDocuments,
  type PartId,
  type TextDocument,
} from "./answers";
import { Drawing } from "./Drawing";
import { useStrings } from "./strings";
import "./lab.css";

const tones = {
  found: "success",
  missed: "danger",
  wrong: "danger",
} as const;

function Documents({
  documents,
  query,
}: {
  documents: TextDocument[];
  query: string;
}) {
  return (
    <ul className="plain-list record-list">
      {documents.map((document) => (
        <li key={document.title}>
          <strong>{document.title}</strong>
          <span>
            {markWords(document.text, query).map((piece, index) =>
              piece.match ? <mark key={index}>{piece.text}</mark> : piece.text,
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function AffectedCustomersDemo() {
  const s = useStrings();
  const [part, setPart] = useState<PartId>("P-20");
  const [removed, setRemoved] = useState("");
  const name = partName(part);
  const { links, documents, hits, paths, customers } = compare(part, removed);
  const count = (result: keyof typeof tones) =>
    customers.filter((customer) => customer.result === result).length;
  const removable = new Set(
    followLinks(allLinks, part).flatMap((path) => path.links),
  );

  return (
    <Stack gap="lg">
      <Stack gap="xs">
        <h2 className="shop-heading">{s.question(name)}</h2>
        <p>{s.definition}</p>
      </Stack>
      <Columns min="md" className="record-controls">
        <Stack gap="xs" align="start">
          <span className="uix-field-label" aria-hidden="true">
            {s.part}
          </span>
          <SegmentedControl
            label={s.part}
            value={part}
            onValueChange={(next) => {
              setPart(next as PartId);
              setRemoved("");
            }}
            options={partIds.map((id) => ({
              value: id,
              label: s.partOption(partName(id)),
            }))}
          />
        </Stack>
        <Select
          label={s.remove}
          value={removed}
          onChange={(event) => setRemoved(event.target.value)}
          options={[
            { value: "", label: s.keepAll },
            ...allLinks
              .filter((link) => removable.has(link.id))
              .map((link) => ({
                value: link.id,
                label:
                  link.kind === "part"
                    ? s.removePart(link.machine, partName(link.part))
                    : s.removeOrder(link.order.customer, link.order.id),
              })),
          ]}
        />
      </Columns>
      <p className="demo-note record-summary" role="status">
        {s.summary(count("found"), paths.length, count("wrong"))}
      </p>
      <Columns min="md">
        <Panel label={s.searchPanel} className="demo-task">
          <h3>{s.searchHeading}</h3>
          <Stack gap="xs">
            <strong className="demo-metric">
              {s.named(count("found") + count("wrong"))}
            </strong>
            <p className="demo-caption">
              {s.searched(name, hits.length, documents.length)}
            </p>
          </Stack>
          <ul className="plain-list record-list">
            {customers.map((customer) => (
              <li key={customer.name}>
                <Cluster gap="sm" justify="between">
                  <strong>{customer.name}</strong>
                  <Badge tone={tones[customer.result]}>
                    {s.result[customer.result]}
                  </Badge>
                </Cluster>
                <span>
                  {customer.result === "missed"
                    ? s.reason.missed(customer.order, parts[part])
                    : customer.result === "wrong"
                      ? s.reason.wrong(parts[part])
                      : s.reason.found}
                </span>
              </li>
            ))}
          </ul>
          {hits.length > 0 && (
            <details>
              <summary>{s.showHits(hits.length)}</summary>
              <Documents documents={hits} query={name} />
            </details>
          )}
        </Panel>
        <Panel label={s.linksPanel} className="demo-task">
          <h3>{s.linksHeading}</h3>
          <Stack gap="xs">
            <strong className="demo-metric">{s.reached(paths.length)}</strong>
            <p className="demo-caption">{s.followed}</p>
          </Stack>
          {paths.length ? (
            <ul className="plain-list record-list">
              {paths.map((path) => (
                <li key={path.order.id}>
                  <strong>{path.order.customer}</strong>
                  <span>
                    {[
                      s.partOption(name),
                      path.machine,
                      s.orderNode(path.order.id),
                      path.order.customer,
                    ].join(" → ")}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p>{s.linksEmpty}</p>
          )}
          <p className="demo-caption">{s.linksLimit}</p>
        </Panel>
      </Columns>
      <Stack gap="md">
        <h3 className="record-heading">{s.drawing}</h3>
        <Drawing paths={paths} removed={removed} />
        <p className="demo-caption">{s.drawingNote}</p>
      </Stack>
      <details>
        <summary>{s.allRecords}</summary>
        <Columns min="md">
          <Stack gap="sm">
            <h3 className="record-heading">{s.documents}</h3>
            <Documents documents={documents} query={name} />
          </Stack>
          <Stack gap="sm">
            <h3 className="record-heading">{s.links}</h3>
            <ul className="plain-list record-list">
              {links.map((link) => (
                <li key={link.id}>
                  {link.kind === "part"
                    ? s.partOf(s.partOption(partName(link.part)), link.machine)
                    : s.orderOf(
                        link.machine,
                        link.order.id,
                        link.order.customer,
                      )}
                </li>
              ))}
            </ul>
          </Stack>
        </Columns>
      </details>
      <Panel label={s.searchWins} className="demo-task">
        <h3>{s.searchWinsQuestion}</h3>
        <Columns min="md">
          <Stack gap="xs">
            <strong>{s.searchAnswer}</strong>
            <Documents
              documents={searchDocuments(documents, "loud")}
              query="loud"
            />
          </Stack>
          <Stack gap="xs">
            <strong>{s.linksAnswer}</strong>
            <p>{s.linksNoAnswer}</p>
          </Stack>
        </Columns>
      </Panel>
      <p className="demo-caption">{s.method}</p>
    </Stack>
  );
}
