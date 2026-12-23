import { createContext, useContext } from "react";
import type { Outcome, RefundRequest, RequestDay } from "./rules";

const euros = (value: number) => `€${value}`;
const days: Record<RequestDay, string> = {
  "2026-11-28": "28 November",
  "2026-12-03": "3 December",
};
const outcomes: Record<Outcome, string> = {
  allowed: "Allowed",
  person: "Needs a person",
  refused: "Refused",
};
const english = {
  intro:
    "An agent wants to refund a customer. Four written rules decide whether it may. Change one value and see which rule decides.",
  proposalPanel: "1 · The agent proposes",
  proposal: (amount: number) => `Refund ${euros(amount)} to Eva Lang.`,
  proposalReason: (paid: number) =>
    `Her lamp arrived with a broken shade. She paid ${euros(paid)}.`,
  amount: "Refund in euros",
  customer: "Customer",
  customers: {
    regular: "Regular customer",
    new: "First order",
  } satisfies Record<RefundRequest["customer"], string>,
  day: "Day of the request",
  days,
  decisionPanel: "2 · The rules decide",
  outcomes,
  next: {
    allowed: "The agent may send the refund.",
    person: "The refund waits until a person approves it.",
    refused: "The refund is not sent.",
  } satisfies Record<Outcome, string>,
  because: {
    paid: (amount: number, paid: number) =>
      `${euros(amount)} is more than the ${euros(paid)} the customer paid.`,
    new: () => "This is the customer’s first order.",
    limit: (amount: number, _paid: number, limit: number) =>
      `${euros(amount)} is above the limit of ${euros(limit)}.`,
    other: (amount: number, _paid: number, limit: number) =>
      `${euros(amount)} is within the limit of ${euros(limit)}, and no other rule applies.`,
  },
  rulesHeading: "Checked from top to bottom",
  rules: {
    paid: (paid: number) =>
      `More than the customer paid (${euros(paid)}): refused`,
    new: () => "First order from this customer: a person decides",
    limit: (_paid: number, limit: number) =>
      `More than ${euros(limit)}: a person decides`,
    other: () => "Everything else: allowed",
  },
  decides: "Decides",
  passed: "Does not apply",
  skipped: "Not checked",
  versionHeading: "The same request on another day",
  version: (
    day: RequestDay,
    outcome: Outcome,
    limit: number,
    changed: boolean,
  ) =>
    `${changed ? "On" : "Same answer on"} ${days[day]}: ${outcomes[outcome]}. The limit was ${euros(limit)} on that day.`,
  versionNote: (before: number, after: number) =>
    `The limit fell from ${euros(before)} to ${euros(after)} on 1 December. The rules valid on the day of the request count, so an old decision can be right even if today’s rule says otherwise.`,
  method:
    "No AI model runs here. The proposal is fixed text, and a few lines of code in your browser check the rules. Nothing is refunded.",
};
export const AgentRulesStrings = createContext(english);
export const useStrings = () => useContext(AgentRulesStrings);
