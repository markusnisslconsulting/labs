import { expect, test, type Page } from "@playwright/test";
import { openStory } from "./ready";

async function staysWithinPage(page: Page) {
  const size = await page.evaluate(() => ({
    content: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth,
  }));
  expect(size.content).toBeLessThanOrEqual(size.viewport + 1);
}

for (const theme of ["light", "dark"]) {
  test(`Docs examples and source remain readable in ${theme}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 900 });
    await page.goto(
      `/iframe.html?id=guides-accessibility--docs&viewMode=docs&globals=theme:${theme}`,
    );
    await page.waitForFunction(
      (theme) => document.documentElement.getAttribute("data-theme") === theme,
      theme,
    );
    await expect(
      page.getByRole("textbox", { name: "Contact name", exact: true }),
    ).toBeVisible();
    const source = page
      .locator("pre.prismjs")
      .filter({ hasText: "export function ContactForm" });
    await expect(source).toBeVisible();
    const colours = await page
      .locator(".sbdocs-preview .docs-story")
      .first()
      .evaluate((node) => ({
        example: getComputedStyle(node).backgroundColor,
        page: getComputedStyle(document.body).backgroundColor,
      }));
    expect(colours.example).toBe(colours.page);
    expect(colours.example).not.toBe("rgba(0, 0, 0, 0)");
    await staysWithinPage(page);
  });

  test(`guide preferences and form work in ${theme}`, async ({
    page,
    browserName,
  }) => {
    await openStory(page, "guides-examples--local-preferences", {
      globals: `theme:${theme}`,
    });
    const checkbox = page.getByRole("checkbox", {
      name: "Workshop reminders",
      exact: true,
    });
    await expect(checkbox).not.toBeChecked();
    const workshop = { name: "Coffee with Markus", exact: true };
    await expect(page.getByRole("region", workshop)).toBeVisible();
    await checkbox.focus();
    await page.keyboard.press("Space");
    await expect(checkbox).toBeChecked();
    await expect(page.getByRole("status")).toHaveText("Reminders are on.");
    const card = page.getByRole("button", { name: "Card", exact: true });
    await page.evaluate(() => document.fonts.ready);
    const layout = async () =>
      Promise.all(
        [
          page.getByRole("heading", workshop),
          page.getByRole("status"),
          checkbox,
          page.getByRole("button", { name: "Reset preference", exact: true }),
          page.locator(".uix-panel, .uix-card"),
        ].map((node) => node.boundingBox()),
      );
    const before = await layout();
    await card.press("Enter");
    await expect(card).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("article", workshop)).toBeVisible();
    expect(await layout()).toEqual(before);
    await expect(checkbox).toBeChecked();
    await checkbox.focus();
    // Safari uses Option+Tab to include buttons in sequential navigation.
    await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");
    await expect(
      page.getByRole("button", { name: "Reset preference", exact: true }),
    ).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(checkbox).not.toBeChecked();

    await openStory(page, "guides-examples--accessible-form", {
      globals: `theme:${theme}`,
    });
    const field = page.getByRole("textbox", {
      name: "Contact name",
      exact: true,
    });
    await expect(field).toHaveAttribute("required", "");
    await page
      .getByRole("button", { name: "Save example", exact: true })
      .click();
    await expect(field).toHaveAttribute("aria-invalid", "true");
    const errorLink = page.getByRole("link", {
      name: "Contact name",
      exact: true,
    });
    await expect(errorLink).toBeVisible();
    await errorLink.click();
    await expect(field).toBeFocused();
    await field.fill("Alex Example");
    await page
      .getByRole("button", { name: "Save example", exact: true })
      .click();
    await expect(page.getByRole("status")).toHaveText(
      "Request saved in this example.",
    );
    await expect(errorLink).toHaveCount(0);
  });

  for (const width of [320, 1280]) {
    test(`brand references fit ${width}px in ${theme}`, async ({
      page,
      request,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      for (const reference of ["logo", "typography", "colour"]) {
        await openStory(page, `foundations-${reference}--reference`, {
          globals: `theme:${theme}`,
        });
        await staysWithinPage(page);
        if (reference === "logo") {
          const downloads = page.getByRole("link", {
            name: /^Download .* logo$/,
          });
          await expect(downloads).toHaveText([
            "Download navy logo",
            "Download white logo",
            "Download black logo",
          ]);
          for (const link of await downloads.all()) {
            const href = await link.getAttribute("href");
            const response = await request.get(new URL(href!, page.url()).href);
            expect(response.ok()).toBe(true);
            const bytes = await response.body();
            expect(bytes.subarray(0, 4).toString()).toBe("RIFF");
            expect(bytes.subarray(8, 12).toString()).toBe("WEBP");
          }
        }
        if (reference === "typography") {
          const title = page.getByRole("textbox", {
            name: "Workshop title",
            exact: true,
          });
          await title.fill("A saved title");
          await page
            .getByRole("button", { name: "Save title", exact: true })
            .click();
          await title.fill("An unsaved title");
          await page
            .getByRole("button", { name: "Cancel", exact: true })
            .click();
          await expect(title).toHaveValue("A saved title");
          expect(
            await page
              .locator(".brand-type-display")
              .evaluate((node) => getComputedStyle(node).fontFamily),
          ).toContain("Bricolage");
        }
      }
    });

    test(`workshop links, questions and form work at ${width}px in ${theme}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await openStory(page, "patterns-workshop--page", {
        globals: `theme:${theme}`,
      });
      await staysWithinPage(page);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      for (const link of await page.locator('a[href^="#"]').all()) {
        const href = await link.getAttribute("href");
        expect(await page.locator(href!).count()).toBe(1);
      }
      await page
        .getByRole("link", { name: "Explore the topics", exact: true })
        .click();
      await expect(page).toHaveURL(/#topics$/);
      const question = page.getByRole("button", {
        name: "Can I book this workshop?",
        exact: true,
      });
      await question.focus();
      await page.keyboard.press("Enter");
      await expect(question).toHaveAttribute("aria-expanded", "true");
      await expect(
        page.getByText(
          "This is a fictional workshop. The form demonstrates validation and local state; it does not create a booking.",
        ),
      ).toBeVisible();
      await page
        .getByRole("textbox", { name: "Contact name", exact: true })
        .fill("Alex Example");
      await page
        .getByRole("button", { name: "Save example", exact: true })
        .click();
      await expect(page.getByRole("status")).toHaveText(
        "Request saved in this example.",
      );
      await page.evaluate(
        () => (document.documentElement.style.fontSize = "200%"),
      );
      await staysWithinPage(page);
    });
  }
}

test("the coffee recipe responds to keyboard input and resets in place", async ({
  page,
}) => {
  await openStory(page, "guides-examples--coffee-studio");
  const recipe = page.getByRole("status");
  const latte = page.getByRole("button", { name: "Latte", exact: true });
  await latte.press("Space");
  await expect(latte).toHaveAttribute("aria-pressed", "true");
  await page
    .getByRole("combobox", { name: "Milk", exact: true })
    .selectOption({ label: "Oat milk" });
  const shot = page.getByRole("checkbox", { name: "Extra shot", exact: true });
  await shot.press("Space");
  await expect(shot).toBeFocused();
  await expect(recipe).toContainText("Latte · 270 ml");
  await expect(recipe).toContainText("90 ml espresso + 180 ml oat milk");
  await page
    .getByRole("button", { name: "Surprise me", exact: true })
    .press("Enter");
  await expect(latte).toHaveAttribute("aria-pressed", "false");
  await page.getByRole("button", { name: "Reset", exact: true }).press("Enter");
  await expect(recipe).toContainText("Flat white · 180 ml");
  await expect(recipe).toContainText("60 ml espresso + 120 ml whole milk");
  await expect(shot).not.toBeChecked();
});

test("Docs opens a single command palette on request and keeps arrows in its input", async ({
  page,
}) => {
  await page.goto(
    "/iframe.html?id=components-commandpalette--docs&viewMode=docs",
  );
  const trigger = page.getByRole("button", {
    name: "Open commands",
    exact: true,
  });
  await expect(trigger).toBeVisible();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await trigger.press("Enter");
  const field = page.getByRole("combobox");
  await expect(field).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("option", { selected: true })).toHaveText(
    "Make a latte",
  );
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.getByRole("status")).toHaveText("Make a latte");
});

test("year selection moves the calendar without committing a date", async ({
  page,
}) => {
  await page.goto("/iframe.html?id=components-datepicker--docs&viewMode=docs");
  await page.locator(".uix-datepicker-toggle").click();
  const year = page.getByRole("combobox", { name: "Year", exact: true });
  await year.selectOption("2035");
  await expect(page.getByRole("textbox")).toHaveValue("2026-08-20");
  await page.locator('[data-date="2035-08-03"]').click();
  await expect(page.getByRole("textbox")).toHaveValue("2035-08-03");
});

test("the page source exposes the layout and its card slots", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto(
    "/iframe.html?id=examples-main-page--docs&viewMode=docs&globals=theme:dark",
  );
  const section = page.getByRole("combobox", {
    name: "Explore the page source",
    exact: true,
  });
  await section.selectOption("Articles");
  const listing = page.locator(".labs-sections pre");
  await expect(listing).toContainText("<Card.Media");
  await expect(listing).toContainText("<Card.Body>");
  await section.selectOption("Services");
  await expect(listing).toContainText("<Tabs.Panel");
  await expect(listing).not.toContainText("<ServiceCard");
  await page
    .getByRole("switch", { name: "Show code", exact: true })
    .first()
    .click();
  const pageCode = page.locator(".sbdocs-preview pre").first();
  await expect(pageCode).toContainText("<Section");
  await expect(pageCode).not.toContainText("chromatic:");
  await expect(
    page.frameLocator('iframe[title="English"]').locator("html"),
  ).toHaveAttribute("data-theme", "dark");
  await staysWithinPage(page);
});
