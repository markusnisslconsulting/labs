import { expect, test, type Page } from "@playwright/test";

// Deterministic API doubles check the lab's calls and lifecycle, not model quality.
async function installApis(page: Page) {
  await page.addInitScript(() => {
    const state = {
      calls: [] as Array<{ api: string; method: string; input?: unknown }>,
      detected: "de",
      failure: "",
      quota: 1000,
    };
    Object.assign(window, { aiTest: state });
    function api(name: string) {
      return class {
        static async availability(options?: unknown) {
          state.calls.push({
            api: name,
            method: "availability",
            input: options,
          });
          return "downloadable";
        }
        static async create(options?: unknown) {
          state.calls.push({ api: name, method: "create", input: options });
          return new this();
        }
        destroy() {
          state.calls.push({ api: name, method: "destroy" });
        }
        async detect(text: string) {
          state.calls.push({ api: name, method: "detect", input: text });
          return [{ detectedLanguage: state.detected, confidence: 0.98 }];
        }
        async translate(text: string) {
          state.calls.push({ api: name, method: "translate", input: text });
          if (state.failure) throw new Error(state.failure);
          return "Customer Meier asks where order 4711 is.";
        }
        async measureInputUsage() {
          return 80;
        }
        get inputQuota() {
          return state.quota;
        }
        async summarize(text: string) {
          state.calls.push({ api: name, method: "summarize", input: text });
          return "Replacement shipped. Friday arrival was requested.";
        }
        summarizeStreaming(text: string) {
          state.calls.push({ api: name, method: "stream", input: text });
          return new ReadableStream({
            start(controller) {
              controller.enqueue("Replacement ");
              controller.enqueue("shipped.");
              controller.close();
            },
          });
        }
        async write(text: string) {
          state.calls.push({ api: name, method: "write", input: text });
          return "Your parcel have shipped.";
        }
        async rewrite(text: string) {
          state.calls.push({ api: name, method: "rewrite", input: text });
          return "Your lamp have shipped.";
        }
        async proofread(text: string) {
          state.calls.push({ api: name, method: "proofread", input: text });
          return {
            correctedInput: "Your lamp has shipped.",
            corrections: [{ startIndex: 10, endIndex: 14, correction: "has" }],
          };
        }
        async prompt(text: string, options: unknown) {
          state.calls.push({
            api: name,
            method: "prompt",
            input: { text, options },
          });
          return JSON.stringify({
            orderNumber: text.includes("4711") ? "4711" : "",
            issue: "Delivery status",
          });
        }
      };
    }
    for (const name of [
      "Translator",
      "LanguageDetector",
      "Summarizer",
      "LanguageModel",
      "Writer",
      "Rewriter",
      "Proofreader",
    ])
      Object.defineProperty(window, name, {
        configurable: true,
        value: api(name),
      });
  });
}
async function state(page: Page) {
  return page.evaluate(
    () =>
      (
        window as unknown as {
          aiTest: {
            calls: Array<{ api: string; method: string; input?: unknown }>;
          };
        }
      ).aiTest,
  );
}

test("translation works before detection, and detecting does not start translation", async ({
  page,
}) => {
  await installApis(page);
  await page.goto("/on-device-ai");
  await page
    .getByRole("button", { name: "Translate to English", exact: true })
    .click();
  await expect(
    page
      .getByLabel("English translation")
      .getByText("Customer Meier asks where order 4711 is.", { exact: true }),
  ).toBeVisible();
  let calls = (await state(page)).calls;
  expect(
    calls.some(
      (call) => call.api === "LanguageDetector" && call.method === "create",
    ),
  ).toBe(false);
  expect(
    calls.filter(
      (call) => call.api === "Translator" && call.method === "destroy",
    ),
  ).toHaveLength(1);
  await page.getByRole("tab", { name: "Detect", exact: true }).click();
  await page
    .getByRole("button", { name: "Detect language", exact: true })
    .click();
  await expect(
    page.getByText("de · confidence 0.980", { exact: true }),
  ).toBeVisible();
  calls = (await state(page)).calls;
  expect(
    calls.filter(
      (call) => call.api === "Translator" && call.method === "create",
    ),
  ).toHaveLength(1);
  expect(
    calls.filter(
      (call) => call.api === "LanguageDetector" && call.method === "destroy",
    ),
  ).toHaveLength(1);
});

test("failed translation destroys its instance and leaves a retry", async ({
  page,
}) => {
  await installApis(page);
  await page.goto("/on-device-ai");
  await page.evaluate(() => {
    (window as unknown as { aiTest: { failure: string } }).aiTest.failure =
      "Translation failed for testing";
  });
  await page
    .getByRole("button", { name: "Translate to English", exact: true })
    .click();
  await expect(page.getByRole("alert")).toHaveText(
    "Translation failed for testing",
  );
  expect(
    (await state(page)).calls.filter(
      (call) => call.api === "Translator" && call.method === "destroy",
    ),
  ).toHaveLength(1);
  await expect(
    page.getByRole("button", { name: "Translate to English", exact: true }),
  ).toBeEnabled();
});

test("summary uses the visible input, matching options, quota, and streamed chunks", async ({
  page,
}) => {
  await installApis(page);
  await page.goto("/on-device-ai");
  await page.getByRole("tab", { name: "Summarize", exact: true }).click();
  await page
    .getByLabel("Conversation to summarize")
    .fill("A replacement was shipped.");
  await page.getByLabel("Summary type").selectOption("headline");
  await page
    .getByRole("checkbox", {
      name: "Stream the result as it arrives",
      exact: true,
    })
    .check();
  await page
    .getByRole("button", { name: "Summarize conversation", exact: true })
    .click();
  await expect(
    page.getByText("Replacement shipped.", { exact: true }),
  ).toBeVisible();
  let calls = (await state(page)).calls;
  expect(
    calls.findLast(
      (call) => call.api === "Summarizer" && call.method === "create",
    )?.input,
  ).toMatchObject({
    type: "headline",
    format: "plain-text",
    length: "short",
    expectedInputLanguages: ["en"],
    outputLanguage: "en",
  });
  expect(calls.findLast((call) => call.method === "stream")?.input).toBe(
    "A replacement was shipped.",
  );
  await page.evaluate(() => {
    (window as unknown as { aiTest: { quota: number } }).aiTest.quota = 10;
  });
  await page
    .getByRole("button", { name: "Summarize conversation", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("too long");
  calls = (await state(page)).calls;
  expect(calls.filter((call) => call.method === "stream")).toHaveLength(1);
  expect(
    calls.filter(
      (call) => call.api === "Summarizer" && call.method === "destroy",
    ),
  ).toHaveLength(2);
});

test("extraction has its own English input and the article's missing-field instructions", async ({
  page,
}) => {
  await installApis(page);
  await page.goto("/on-device-ai");
  await page.getByRole("tab", { name: "Extract", exact: true }).click();
  await page
    .getByLabel("English message to extract from")
    .fill("Customer Meier asks where the delivery is.");
  await page
    .getByRole("button", {
      name: "Extract order number and issue",
      exact: true,
    })
    .click();
  await expect(
    page.locator(".lab-demo pre").filter({ hasText: '"orderNumber": ""' }),
  ).toBeVisible();
  const calls = (await state(page)).calls;
  expect(
    calls.find(
      (call) => call.api === "LanguageModel" && call.method === "create",
    )?.input,
  ).toMatchObject({
    expectedInputs: [{ type: "text", languages: ["en"] }],
    expectedOutputs: [{ type: "text", languages: ["en"] }],
  });
  expect(calls.find((call) => call.method === "prompt")?.input).toMatchObject({
    text: expect.stringContaining(
      "Use an empty string for a field that is missing.",
    ),
    options: { responseConstraint: { additionalProperties: false } },
  });
  expect(
    calls.filter(
      (call) => call.api === "LanguageModel" && call.method === "destroy",
    ),
  ).toHaveLength(1);
});

test("writing tools share the reviewed draft and release each session", async ({
  page,
}) => {
  await installApis(page);
  await page.goto("/on-device-ai");
  const draft = page.getByLabel("Reply draft");
  const original = await draft.inputValue();
  const click = (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  await page.getByLabel("Instructions for Writer").fill("Confirm shipment");
  await click("Generate reply");
  await expect(draft).toHaveValue(original);
  await click("Apply to draft");
  await page.getByRole("tab", { name: "Rewriter", exact: true }).click();
  await page.getByLabel("Reply tone").selectOption("more-casual");
  await click("Rewrite reply");
  await click("Apply to draft");
  await page.getByRole("tab", { name: "Proofreader", exact: true }).click();
  await click("Check reply");
  await expect(page.locator(".reply-editor del")).toHaveText("have");
  await expect(page.locator(".reply-editor ins")).toHaveText("has");
  await expect(draft).toHaveValue("Your lamp have shipped.");
  await click("Apply to draft");
  await expect(draft).toHaveValue("Your lamp has shipped.");
  const calls = (await state(page)).calls;
  expect(
    calls
      .filter((c) => ["write", "rewrite", "proofread"].includes(c.method))
      .map((c) => c.input),
  ).toEqual([
    "Confirm shipment",
    "Your parcel have shipped.",
    "Your lamp have shipped.",
  ]);
  expect(
    calls.find((c) => c.api === "Rewriter" && c.method === "create")?.input,
  ).toMatchObject({ tone: "more-casual" });
  expect(calls.filter((c) => c.method === "destroy").map((c) => c.api)).toEqual(
    ["Writer", "Rewriter", "Proofreader"],
  );
  await click("Reset draft");
  await expect(draft).toHaveValue(original);
});

test("running a tool and reviewing its reply keep the keyboard focus", async ({
  page,
}) => {
  await installApis(page);
  await page.goto("/on-device-ai");
  const button = (name: string) =>
    page.getByRole("button", { name, exact: true });
  await button("Translate to English").press("Enter");
  await expect(page.getByLabel("English translation")).toBeVisible();
  await expect(button("Translate to English")).toBeFocused();
  await page.getByRole("tab", { name: "Extract", exact: true }).click();
  await page.getByLabel("English message to extract from").fill("Order 4711");
  await button("Use latest translation").press("Enter");
  await expect(
    page.getByLabel("English message to extract from"),
  ).toBeFocused();

  await button("Generate reply").press("Enter");
  await button("Dismiss").press("Enter");
  await expect(button("Generate reply")).toBeFocused();
  await page.keyboard.press("Enter");
  await button("Apply to draft").press("Enter");
  await expect(page.getByLabel("Reply draft")).toBeFocused();
});

test("availability is checked again after a run, and a bad tag is explained", async ({
  page,
}) => {
  await installApis(page);
  await page.goto("/on-device-ai");
  const pill = page.getByText("Model available", { exact: true });
  await expect(
    page.getByRole("button", { name: "Translate to English", exact: true }),
  ).toBeEnabled();
  await expect(pill).toHaveCount(0);
  await page.evaluate(() => {
    const translator = (
      window as unknown as { Translator: { availability: unknown } }
    ).Translator;
    translator.availability = async () => "available";
  });
  await page
    .getByRole("button", { name: "Translate to English", exact: true })
    .click();
  await expect(pill).toBeVisible();
  await page.getByLabel("Source language tag").fill("not a tag");
  await expect(page.getByText(/Enter a language tag such as/)).toBeVisible();
});
