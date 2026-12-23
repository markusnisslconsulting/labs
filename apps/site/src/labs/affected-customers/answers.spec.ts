import { describe, expect, it } from "vitest";
import {
  allLinks,
  compare,
  followLinks,
  markWords,
  partIds,
  searchDocuments,
  writeDocuments,
} from "./answers";

const outcome = (...args: Parameters<typeof compare>) =>
  Object.fromEntries(
    compare(...args).customers.map((item) => [item.name, item.result]),
  );
const reached = (...args: Parameters<typeof compare>) =>
  compare(...args).paths.map((path) => path.order.customer);

describe("search and links answer the same question", () => {
  it("finds customers through the machine whose documents never name the pump", () => {
    expect(reached("P-20")).toEqual([
      "Café Amsel",
      "Hotel Birke",
      "Bakery Kern",
    ]);
    expect(outcome("P-20")).toEqual({
      "Café Amsel": "missed",
      "Hotel Birke": "found",
      "Bakery Kern": "missed",
    });
  });
  it("separates a mention of the valve from an order that needs it", () => {
    expect(outcome("V-7")).toEqual({
      "Café Amsel": "wrong",
      "Hotel Birke": "missed",
      "Bakery Kern": "missed",
      "Bistro Linde": "found",
    });
  });
  it("gives the same answer on both sides when the order names the part", () => {
    expect(outcome("D-5")).toEqual({ "Café Amsel": "found" });
  });
  it("changes both sides when a link is removed", () => {
    expect(reached("P-20", "P-20/Barista One")).toEqual([
      "Hotel Birke",
      "Bakery Kern",
    ]);
    expect(compare("P-20").hits).toHaveLength(3);
    expect(compare("P-20", "P-20/Barista One").hits).toHaveLength(2);
    expect(outcome("P-20", "Barista Pro/102")["Hotel Birke"]).toBe("wrong");
  });
  it("keeps every removable link meaningful", () => {
    for (const part of partIds)
      for (const id of new Set(
        followLinks(allLinks, part).flatMap((path) => path.links),
      ))
        expect(reached(part, id).length).toBeLessThan(reached(part).length);
  });
});

describe("text search", () => {
  it("ignores case and a plural s, and ranks more matches first", () => {
    const documents = [
      { title: "one", text: "Two PUMPS arrived." },
      { title: "none", text: "A pumpkin." },
      { title: "both", text: "The pump P-20." },
    ];
    expect(
      searchDocuments(documents, "pump P-20").map((item) => item.title),
    ).toEqual(["both", "one"]);
  });
  it("marks matches without changing the text", () => {
    for (const { text } of writeDocuments(allLinks))
      expect(
        markWords(text, "valve V-7")
          .map((piece) => piece.text)
          .join(""),
      ).toBe(text);
  });
  it("answers a question that the links cannot", () => {
    expect(
      searchDocuments(writeDocuments(allLinks), "loud").map(
        (item) => item.title,
      ),
    ).toEqual(["E-mail from Hotel Birke"]);
  });
});
