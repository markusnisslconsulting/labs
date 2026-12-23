import { expect, test } from "@playwright/test";
import { openStory } from "./ready";

test.use({
  viewport: { width: 390, height: 844 },
  hasTouch: true,
  isMobile: true,
});

for (const density of ["default", "compact"]) {
  test(`form fields are 44px targets on a phone, ${density}`, async ({
    page,
  }) => {
    await openStory(page, "components-form--order-request", {
      globals: `density:${density}`,
    });
    const targets = page.locator(
      ".uix-field-row, .uix-select, .uix-check, .uix-checkbox",
    );
    await expect(targets).toHaveCount(8);
    for (const target of await targets.all()) {
      const box = (await target.boundingBox())!;
      const name = await target.getAttribute("class");
      /* The select sits inside its row's 1px borders. */
      expect(box.height, name ?? "").toBeGreaterThanOrEqual(
        name?.includes("uix-select") ? 42 : 43.5,
      );
      expect(box.x + box.width).toBeLessThanOrEqual(390);
    }
  });
}

test("a radio shows keyboard focus", async ({ page }) => {
  await openStory(page, "components-radiogroup--shipping-speed");
  await page.keyboard.press("Tab");
  await expect(
    page.locator(".uix-radio-input:focus-visible + .uix-radio-dot"),
  ).toHaveCSS("outline-style", "solid");
});
