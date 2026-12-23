import { createContext, useContext } from "react";

const customers = (count: number) =>
  `${count} ${count === 1 ? "customer" : "customers"}`;
const english = {
  intro:
    "A supplier stops delivering a part. Text search and linked records answer the same question from the same facts. Compare the two lists.",
  question: (part: string) => `No more ${part}. Which customers are affected?`,
  definition:
    "Affected means: the customer has an open order for a machine that needs this part.",
  part: "Which part stops?",
  partOption: (name: string) => name[0]!.toUpperCase() + name.slice(1),
  remove: "Remove one link",
  keepAll: "Keep all links",
  removePart: (machine: string, part: string) =>
    `${machine} no longer needs ${part}`,
  removeOrder: (customer: string, order: string) =>
    `${customer} cancels order ${order}`,
  summary: (found: number, affected: number, wrong: number) => {
    const extra = wrong
      ? ` It also names ${customers(wrong)} who ${wrong === 1 ? "is" : "are"} not affected.`
      : "";
    if (!affected) return `No customer is affected.${extra}`;
    if (found === affected && !wrong)
      return `Same answer: both find ${affected === 1 ? "the one affected customer" : `all ${affected} affected customers`}.`;
    return `Search finds ${found} of ${affected} affected ${affected === 1 ? "customer" : "customers"}.${extra} The links lead to ${affected === 1 ? "that customer" : affected === 2 ? "both" : `all ${affected}`}.`;
  },
  searchPanel: "1 · Text search",
  searchHeading: "Which documents mention it?",
  named: (count: number) => `${customers(count)} named`,
  searched: (query: string, hits: number, total: number) =>
    `Searched for “${query}”: ${hits} of ${total} documents match.`,
  result: { found: "Found", missed: "Missed", wrong: "Not affected" },
  reason: {
    found: "A matching document names this customer.",
    missed: (order: string, part: string) =>
      `Order ${order} names the machine, not the ${part}.`,
    wrong: (part: string) =>
      `Mentions the ${part}, but no open order needs it.`,
  },
  showHits: (count: number) =>
    count === 1
      ? "Read the matching document"
      : `Read the ${count} matching documents`,
  linksPanel: "2 · Following the links",
  linksHeading: "Which orders depend on it?",
  reached: (count: number) => `${customers(count)} reached`,
  followed: "From part to machine to order to customer.",
  orderNode: (id: string) => `Order ${id}`,
  linksEmpty: "No link leads from this part to an open order.",
  linksLimit:
    "The path is the reason. If a link is missing from the records, the customer is missing here too.",
  drawing: "The links as a drawing",
  columns: ["Part", "Machine", "Order", "Customer"],
  drawingNote:
    "Thick lines lead from the stopped part to a customer. A dashed line is the link you removed.",
  allRecords: "Read all documents and links",
  documents: "Documents",
  links: "Links",
  partOf: (part: string, machine: string) => `${part} is in ${machine}`,
  orderOf: (machine: string, order: string, customer: string) =>
    `${machine} is in order ${order} from ${customer}`,
  searchWins: "Where search is the better tool",
  searchWinsQuestion: "Who found the machine too loud?",
  searchAnswer: "Search for “loud”",
  linksAnswer: "Links",
  linksNoAnswer:
    "No answer. They connect parts, machines, orders and customers. What someone wrote is not in them.",
  method:
    "No AI model runs here. A short program in your browser computes both answers, and the company is made up.",
};
export const AffectedCustomersStrings = createContext(english);
export const useStrings = () => useContext(AffectedCustomersStrings);
