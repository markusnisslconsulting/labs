import { describe, expect, it } from "vitest";
import { decide, limitOn, type RefundRequest } from "./rules";

const request: RefundRequest = {
  amount: 150,
  customer: "regular",
  day: "2026-12-03",
};
const answer = (change: Partial<RefundRequest>) => {
  const { rule, outcome } = decide({ ...request, ...change });
  return [rule, outcome];
};

describe("refund rules", () => {
  it("allows a refund up to and including the limit", () => {
    expect(answer({ amount: 100 })).toEqual(["other", "allowed"]);
    expect(answer({ amount: 110 })).toEqual(["limit", "person"]);
  });
  it("never refunds more than the customer paid", () => {
    expect(answer({ amount: 240 })).toEqual(["limit", "person"]);
    expect(answer({ amount: 250 })).toEqual(["paid", "refused"]);
    expect(answer({ amount: 250, customer: "new" })).toEqual([
      "paid",
      "refused",
    ]);
  });
  it("asks a person about every first order", () => {
    expect(answer({ amount: 10, customer: "new" })).toEqual(["new", "person"]);
  });
  it("uses the limit that was valid on the day of the request", () => {
    expect(answer({ day: "2026-11-28" })).toEqual(["other", "allowed"]);
    expect(answer({ day: "2026-12-03" })).toEqual(["limit", "person"]);
    expect(limitOn("2026-11-30")).toBe(200);
    expect(limitOn("2026-12-01")).toBe(100);
    expect(() => limitOn("2025-12-31")).toThrow("No refund limit");
  });
});
