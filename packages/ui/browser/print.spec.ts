/**
 * The print sheet has to out-rank the components, and only its layer
 * position makes that true.
 *
 * These rules undo what a component declares — a card's fill, a toast's
 * position — and a component sits in `@layer components`. In `base` they
 * would lose to every component; in `overrides` they would take a
 * product's own print rules with them. Hence
 * `tokens, base, components, print, overrides`, which is asserted in the
 * source and prepended to every emitted stylesheet, and measured here in
 * the only way that counts: with print media in force.
 */
import { test, expect, type Page } from "@playwright/test";
import { openStory } from "./ready";

async function story(page: Page, id: string) {
  await openStory(page, id);
}

/** The same element, measured on screen and then on paper. */
async function screenThenPrint(
  page: Page,
  selector: string,
  read: (el: Element) => string,
) {
  await page.emulateMedia({ media: "screen" });
  const screen = await page.locator(selector).first().evaluate(read);
  await page.emulateMedia({ media: "print" });
  const print = await page.locator(selector).first().evaluate(read);
  await page.emulateMedia({ media: "screen" });
  return { screen, print };
}

test("a card drops its fill and its shadow on paper", async ({ page }) => {
  await story(page, "components-card--with-slots");
  const background = await screenThenPrint(
    page,
    ".uix-card",
    (el) => getComputedStyle(el).backgroundColor,
  );
  const shadow = await screenThenPrint(
    page,
    ".uix-card",
    (el) => getComputedStyle(el).boxShadow,
  );

  expect(
    background.print,
    "the card still prints a filled surface; the print layer is not out-ranking @layer components",
  ).not.toBe(background.screen);
  expect(background.print).toMatch(/rgba\(0, 0, 0, 0\)|transparent/);
  expect(shadow.print, "the card still prints a shadow").toBe("none");
});

test("a card keeps an edge once the fill is gone", async ({ page }) => {
  await story(page, "components-card--with-slots");
  await page.emulateMedia({ media: "print" });
  const width = await page
    .locator(".uix-card")
    .first()
    .evaluate((el) => parseFloat(getComputedStyle(el).borderTopWidth) || 0);
  await page.emulateMedia({ media: "screen" });
  expect(
    width,
    "with no fill and no shadow the card has nothing left to show its bounds",
  ).toBeGreaterThan(0);
});

test("a table repeats its header across pages", async ({ page }) => {
  await story(page, "components-table--wide-columns");
  /* Scoped to the component's table. A bare `thead` matched Storybook's
     own args table, which sits earlier in the story's DOM — measured, the
     first `tbody tr` on this page reads "propertyName", so both table
     tests in this file were reporting on Storybook rather than on
     `Table`. */
  const display = await screenThenPrint(
    page,
    ".uix-table thead",
    (el) => getComputedStyle(el).display,
  );
  expect(
    display.print,
    "thead does not become a table-header-group, so a long table loses its header after page one",
  ).toBe("table-header-group");
});

test("a row is not split across a page break", async ({ page }) => {
  await story(page, "components-table--wide-columns");
  await page.emulateMedia({ media: "print" });
  const value = await page
    .locator(".uix-table tbody tr")
    .first()
    .evaluate((el) => getComputedStyle(el).breakInside);
  await page.emulateMedia({ media: "screen" });
  expect(value).toBe("avoid");
});

test("nothing that cannot be operated is printed", async ({ page }) => {
  await story(page, "components-toaster--stack");
  const display = await screenThenPrint(
    page,
    ".uix-toaster",
    (el) => getComputedStyle(el).display,
  );
  expect(display.screen).not.toBe("none");
  expect(
    display.print,
    "the toast stack prints over the content it was floating above",
  ).toBe("none");
});

test("a dark form prints its answers dark on white", async ({ page }) => {
  await openStory(page, "components-form--order-request", {
    globals: "theme:dark",
  });
  const scope = page.getByRole("textbox", {
    name: "What we should roast",
    exact: true,
  });
  await scope.fill("One line of the order.\n".repeat(12));
  await page.getByText("Fixed", { exact: true }).click();
  await page.emulateMedia({ media: "print" });

  const field = await scope.evaluate((el) => ({
    hidden: el.scrollHeight - el.clientHeight,
    placeholder: getComputedStyle(el, "::placeholder").color,
    channels: getComputedStyle(el)
      .color.match(/[\d.]+/g)!
      .slice(0, 3),
  }));
  expect(field.hidden, "text is cut off on paper").toBeLessThanOrEqual(1);
  expect(field.placeholder).toBe("rgba(0, 0, 0, 0)");
  expect(Math.max(...field.channels.map(Number))).toBeLessThan(128);
  await expect(
    page.locator(".uix-radio-input:checked + .uix-radio-dot"),
  ).toHaveCSS("print-color-adjust", "exact");
});

test("a tooltip's text is dropped and its trigger is kept", async ({
  page,
}) => {
  await story(page, "components-tooltip--on-button");
  const trigger = page.locator("#storybook-root .uix-tooltip").first();
  await trigger.focus();
  await expect(page.locator(".uix-tooltip-content")).toBeVisible();
  await page.emulateMedia({ media: "print" });
  await expect(trigger).toBeVisible();
  await expect(page.locator(".uix-tooltip-content")).toBeHidden();
});
