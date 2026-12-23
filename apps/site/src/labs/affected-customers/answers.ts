/** Fictional records of a small maker of coffee machines. */
export const parts = {
  "P-20": "pump",
  "V-7": "valve",
  "D-5": "display",
} as const;
export type PartId = keyof typeof parts;
export const partIds = Object.keys(parts) as PartId[];
export const partName = (id: PartId) => `${parts[id]} ${id}`;

export const machines = ["Barista One", "Barista Pro", "Filter Duo"] as const;
export type Machine = (typeof machines)[number];

export const orders = [
  {
    id: "101",
    customer: "Café Amsel",
    machine: "Barista One",
    note: "Please set display D-5 to German.",
  },
  {
    id: "102",
    customer: "Hotel Birke",
    machine: "Barista Pro",
    note: "It is for the breakfast room.",
  },
  {
    id: "103",
    customer: "Bakery Kern",
    machine: "Barista Pro",
    note: "Please deliver to the back door.",
  },
  {
    id: "104",
    customer: "Bistro Linde",
    machine: "Filter Duo",
    note: "Please set valve V-7 for hard water.",
  },
] as const satisfies ReadonlyArray<{
  id: string;
  customer: string;
  machine: Machine;
  note: string;
}>;
export type Order = (typeof orders)[number];

const emails = [
  {
    title: "E-mail from Hotel Birke",
    text: "Hotel Birke writes: The pump in your showroom machine was very loud. Will ours be quieter?",
  },
  {
    title: "E-mail from Café Amsel",
    text: "Café Amsel writes: We replaced valve V-7 in our old machine ourselves. It was easy.",
  },
];

export interface PartLink {
  id: string;
  kind: "part";
  part: PartId;
  machine: Machine;
}
export interface OrderLink {
  id: string;
  kind: "order";
  machine: Machine;
  order: Order;
}
export type RecordLink = PartLink | OrderLink;

const partLink = (part: PartId, machine: Machine): PartLink => ({
  id: `${part}/${machine}`,
  kind: "part",
  part,
  machine,
});
export const allLinks: readonly RecordLink[] = [
  partLink("P-20", "Barista One"),
  partLink("D-5", "Barista One"),
  partLink("P-20", "Barista Pro"),
  partLink("V-7", "Barista Pro"),
  partLink("V-7", "Filter Duo"),
  ...orders.map((order): OrderLink => ({
    id: `${order.machine}/${order.id}`,
    kind: "order",
    machine: order.machine,
    order,
  })),
];

export interface Path {
  part: PartId;
  machine: Machine;
  order: Order;
  links: [string, string];
}

/** Follows part, machine, order and customer. */
export function followLinks(links: readonly RecordLink[], part: PartId) {
  const paths: Path[] = [];
  for (const first of links) {
    if (first.kind !== "part" || first.part !== part) continue;
    for (const second of links)
      if (second.kind === "order" && second.machine === first.machine)
        paths.push({
          part,
          machine: first.machine,
          order: second.order,
          links: [first.id, second.id],
        });
  }
  return paths;
}

export interface TextDocument {
  title: string;
  text: string;
}

/** Writes the parts lists and orders from the links, so both sides hold the same facts. */
export function writeDocuments(links: readonly RecordLink[]): TextDocument[] {
  return [
    ...machines.map((machine) => {
      const names = links.flatMap((link) =>
        link.kind === "part" && link.machine === machine
          ? [partName(link.part)]
          : [],
      );
      return {
        title: `Parts list ${machine}`,
        text: names.length
          ? `The ${machine} contains ${names.join(" and ")}.`
          : `The ${machine} is now built from other parts.`,
      };
    }),
    ...links.flatMap((link) =>
      link.kind === "order"
        ? [
            {
              title: `Order ${link.order.id}`,
              text: `${link.order.customer} orders one ${link.machine}. ${link.order.note}`,
            },
          ]
        : [],
    ),
    ...emails,
  ];
}

const wordPattern = /[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*/gu;
const normalize = (word: string) => word.toLowerCase().replace(/s$/, "");

/** Splits a text so that the matching words can be marked. */
export function markWords(text: string, query: string) {
  const wanted = new Set((query.match(wordPattern) ?? []).map(normalize));
  const pieces: Array<{ text: string; match: boolean }> = [];
  let end = 0;
  for (const found of text.matchAll(wordPattern)) {
    if (!wanted.has(normalize(found[0]))) continue;
    if (found.index > end)
      pieces.push({ text: text.slice(end, found.index), match: false });
    pieces.push({ text: found[0], match: true });
    end = found.index + found[0].length;
  }
  if (end < text.length) pieces.push({ text: text.slice(end), match: false });
  return pieces;
}

/** Any word may match. Documents with more matches come first. */
export function searchDocuments(
  documents: readonly TextDocument[],
  query: string,
) {
  return documents
    .map((document) => ({
      ...document,
      score: markWords(document.text, query).filter((piece) => piece.match)
        .length,
    }))
    .filter((document) => document.score > 0)
    .sort((a, b) => b.score - a.score);
}

export function compare(part: PartId, removed?: string) {
  const links = allLinks.filter((link) => link.id !== removed);
  const documents = writeDocuments(links);
  const hits = searchDocuments(documents, partName(part));
  const paths = followLinks(links, part);
  const customers = orders.flatMap((order) => {
    const named = hits.some((hit) => hit.text.includes(order.customer));
    const path = paths.find((item) => item.order.id === order.id);
    if (!named && !path) return [];
    return [
      {
        name: order.customer,
        order: order.id,
        result: named
          ? path
            ? ("found" as const)
            : ("wrong" as const)
          : ("missed" as const),
      },
    ];
  });
  return { links, documents, hits, paths, customers };
}
