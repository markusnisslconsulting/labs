import { expect, test } from "@playwright/test";

test("search misses customers that the links reach, and both change with the part", async ({
  page,
}) => {
  await page.goto("/affected-customers");
  const demo = page.getByRole("region", {
    name: "Interactive demo",
    exact: true,
  });
  const search = demo.getByRole("region", {
    name: "1 · Text search",
    exact: true,
  });
  const links = demo.getByRole("region", {
    name: "2 · Following the links",
    exact: true,
  });
  await expect(demo.getByRole("status")).toHaveText(
    "Search finds 1 of 3 affected customers. The links lead to all 3.",
  );
  await expect(search.getByRole("listitem")).toHaveText([
    /Café Amsel.*Missed/,
    /Hotel Birke.*Found/,
    /Bakery Kern.*Missed/,
  ]);
  await expect(links).toContainText(
    "Pump P-20 → Barista One → Order 101 → Café Amsel",
  );

  await demo.getByRole("button", { name: "Valve V-7", exact: true }).click();
  await expect(search).toContainText("Mentions the valve");
  await expect(links).toContainText("Bistro Linde");

  await demo.getByRole("button", { name: "Display D-5", exact: true }).click();
  await expect(demo.getByRole("status")).toHaveText(
    "Same answer: both find the one affected customer.",
  );
});

test("removing a link works from the keyboard and changes both answers", async ({
  page,
}) => {
  await page.goto("/affected-customers");
  const select = page.getByLabel("Remove one link");
  await select.focus();
  await page.keyboard.type("Barista One");
  await page.keyboard.press("Enter");
  await expect(select).toHaveValue("P-20/Barista One");
  await expect(page.getByText("2 of 9 documents match")).toBeVisible();
  await expect(page.getByText("2 customers reached")).toBeVisible();
  await select.selectOption({ label: "Hotel Birke cancels order 102" });
  await expect(
    page.getByRole("region", { name: "1 · Text search", exact: true }),
  ).toContainText("Not affected");
});
