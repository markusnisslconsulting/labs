import { expect, test } from "@playwright/test";

test("the amount, the customer and the day change the decision and its rule", async ({
  page,
}) => {
  await page.goto("/agent-rules");
  const demo = page.getByRole("region", {
    name: "Interactive demo",
    exact: true,
  });
  const status = demo.getByRole("status");
  const rule = demo.locator('li[aria-current="true"]');
  await expect(status).toContainText("Needs a person");
  await expect(rule).toContainText("More than €100");
  await expect(demo).toContainText("On 28 November: Allowed.");

  await demo.getByRole("button", { name: "28 November", exact: true }).click();
  await expect(status).toContainText("Allowed");
  await expect(status).toContainText("limit of €200");

  await demo.getByRole("button", { name: "First order", exact: true }).click();
  await expect(status).toContainText("Needs a person");
  await expect(rule).toContainText("First order");

  await demo
    .getByRole("slider", { name: "Refund in euros", exact: true })
    .focus();
  await page.keyboard.press("End");
  await expect(status).toContainText("Refused");
  await expect(rule).toContainText("More than the customer paid");
});
