import { useState } from "react";
import { Accordion } from "@markusnisslconsulting/ui/components/Accordion";
import { Alert } from "@markusnisslconsulting/ui/components/Alert";
import { Badge } from "@markusnisslconsulting/ui/components/Badge";
import { Columns } from "@markusnisslconsulting/ui/components/Columns";
import { Field } from "@markusnisslconsulting/ui/components/Field";
import { Panel } from "@markusnisslconsulting/ui/components/Panel";
import { Section } from "@markusnisslconsulting/ui/components/Section";
import { SegmentedControl } from "@markusnisslconsulting/ui/components/SegmentedControl";
import { Select } from "@markusnisslconsulting/ui/components/Select";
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
import { Records } from "./Records";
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
    <Records
      items={documents.map(({ title, text }) => ({
        id: title,
        title,
        detail: markWords(text, query).map((piece, index) =>
          piece.match ? <mark key={index}>{piece.text}</mark> : piece.text,
        ),
      }))}
    />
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

  const same = customers.every((customer) => customer.result === "found");

  return (
    <Section title={s.question(name)} description={s.definition}>
      <Columns min="md">
        <Field label={s.part} nameBy="aria">
          {({ control }) => (
            <SegmentedControl
              {...control}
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
          )}
        </Field>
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
      <Alert severity={same ? "success" : "warning"} role="status">
        <strong>
          {s.summary(count("found"), paths.length, count("wrong"))}
        </strong>
      </Alert>
      <Columns min="md">
        <Panel label={s.searchPanel}>
          <Section
            eyebrow={s.searchHeading}
            title={s.named(count("found") + count("wrong"))}
            description={s.searched(name, hits.length, documents.length)}
          >
            <Records
              items={customers.map(({ name: customer, order, result }) => ({
                id: customer,
                title: customer,
                badge: <Badge tone={tones[result]}>{s.result[result]}</Badge>,
                detail:
                  result === "missed"
                    ? s.reason.missed(order, parts[part])
                    : result === "wrong"
                      ? s.reason.wrong(parts[part])
                      : s.reason.found,
              }))}
            />
            {hits.length > 0 && (
              <Accordion
                items={[
                  {
                    id: "hits",
                    title: s.showHits(hits.length),
                    body: <Documents documents={hits} query={name} />,
                  },
                ]}
              />
            )}
          </Section>
        </Panel>
        <Panel label={s.linksPanel}>
          <Section
            eyebrow={s.linksHeading}
            title={s.reached(paths.length)}
            description={s.followed}
          >
            {paths.length ? (
              <Records
                items={paths.map(({ machine, order }) => ({
                  id: order.id,
                  title: order.customer,
                  detail: [
                    s.partOption(name),
                    machine,
                    s.orderNode(order.id),
                    order.customer,
                  ].join(" → "),
                }))}
              />
            ) : (
              <p>{s.linksEmpty}</p>
            )}
            <p className="demo-caption">{s.linksLimit}</p>
          </Section>
        </Panel>
      </Columns>
      <Section title={s.drawing} description={s.drawingNote}>
        <Drawing paths={paths} removed={removed} />
      </Section>
      <Accordion
        items={[
          {
            id: "records",
            title: s.allRecords,
            body: (
              <Columns min="md">
                <Section title={s.documents} gap="sm">
                  <Documents documents={documents} query={name} />
                </Section>
                <Section title={s.links} gap="sm">
                  <Records
                    items={links.map((link) => ({
                      id: link.id,
                      detail:
                        link.kind === "part"
                          ? s.partOf(
                              s.partOption(partName(link.part)),
                              link.machine,
                            )
                          : s.orderOf(
                              link.machine,
                              link.order.id,
                              link.order.customer,
                            ),
                    }))}
                  />
                </Section>
              </Columns>
            ),
          },
        ]}
      />
      <Panel label={s.searchWins}>
        <Section title={s.searchWinsQuestion}>
          <Columns min="md">
            <Section title={s.searchAnswer} gap="xs">
              <Documents
                documents={searchDocuments(documents, "loud")}
                query="loud"
              />
            </Section>
            <Section title={s.linksAnswer} gap="xs">
              <p>{s.linksNoAnswer}</p>
            </Section>
          </Columns>
        </Section>
      </Panel>
      <p className="demo-caption">{s.method}</p>
    </Section>
  );
}
