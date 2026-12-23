export const paid = 240;
export const requestDays = ["2026-11-28", "2026-12-03"] as const;
export type RequestDay = (typeof requestDays)[number];

/** Each version applies from its start date until the next one starts. */
const limitVersions = [
  { from: "2026-12-01", limit: 100 },
  { from: "2026-01-01", limit: 200 },
];

export interface RefundRequest {
  amount: number;
  customer: "regular" | "new";
  day: RequestDay;
}
export type Outcome = "allowed" | "person" | "refused";

/** Returns the largest refund that needs no approval on that day. */
export function limitOn(day: string) {
  const version = limitVersions.find((item) => item.from <= day);
  if (!version) throw new Error(`No refund limit is valid on ${day}`);
  return version.limit;
}

/** Checked from first to last. The first rule that applies decides. */
export const rules = [
  {
    id: "paid",
    outcome: "refused",
    applies: (request) => request.amount > paid,
  },
  {
    id: "new",
    outcome: "person",
    applies: (request) => request.customer === "new",
  },
  {
    id: "limit",
    outcome: "person",
    applies: (request) => request.amount > limitOn(request.day),
  },
  { id: "other", outcome: "allowed", applies: () => true },
] as const satisfies ReadonlyArray<{
  id: string;
  outcome: Outcome;
  applies: (request: RefundRequest) => boolean;
}>;
export type RuleId = (typeof rules)[number]["id"];

export function decide(request: RefundRequest) {
  const index = rules.findIndex((rule) => rule.applies(request));
  const { id, outcome } = rules[index]!;
  return { index, rule: id, outcome };
}
