import { expect, test, type Locator } from "@playwright/test";
import { openStory } from "./ready";

async function appearance(panel: Locator) {
  return panel.evaluate((node) => {
    const panel = getComputedStyle(node);
    const heading = getComputedStyle(node.querySelector("h2")!);
    const input = getComputedStyle(node.querySelector("input")!);
    const raised = getComputedStyle(
      node.querySelector(".brand-example-raised")!,
    );
    return {
      radius: panel.borderRadius,
      padding: panel.padding,
      body: panel.fontFamily,
      leading: panel.lineHeight,
      heading: heading.fontFamily,
      weight: heading.fontWeight,
      tracking: heading.letterSpacing,
      headingLeading: heading.lineHeight,
      controlRadius: input.borderRadius,
      controlFont: input.fontFamily,
      elevation: raised.boxShadow,
      density: panel.getPropertyValue("--uix-density").trim(),
      accent: panel.getPropertyValue("--uix-accent").trim(),
      focus: panel.getPropertyValue("--uix-focus-ring").trim(),
      soft: panel.getPropertyValue("--uix-accent-soft").trim(),
    };
  });
}

for (const theme of ["light", "dark"]) {
  test(`brand sections retain their appearance inside each page brand in ${theme}`, async ({
    page,
  }) => {
    const samples: Record<string, Awaited<ReturnType<typeof appearance>>[]> =
      {};
    for (const rootBrand of ["default", "coaching", "modern"]) {
      await openStory(page, "foundations-brands--comparison", {
        globals: `theme:${theme}${rootBrand === "default" ? "" : `;brand:${rootBrand}`}`,
      });
      samples[rootBrand] = [];
      for (const name of ["Consulting", "Coaching", "Modern"]) {
        samples[rootBrand]!.push(
          await appearance(page.getByRole("region", { name, exact: true })),
        );
      }
    }
    expect(samples.modern).toEqual(samples.default);
    expect(samples.default![2]!.density).toBe("1.05");
    expect(samples.default![2]!.elevation).toContain("3px 4px");
    expect(samples.coaching).toEqual(samples.default);
    expect(samples.default![0]!.density).toBe("1");
    expect(samples.default![1]!.density).toBe("1.2");
    for (const sample of samples.default!) {
      expect(sample.focus).toBe(sample.accent);
      expect(sample.soft).toContain(sample.accent);
    }

    const consulting = page.getByRole("region", {
      name: "Consulting",
      exact: true,
    });
    const save = consulting.getByRole("button", {
      name: "Save example",
      exact: true,
    });
    const normal = (await save.boundingBox())!.height;
    await consulting.evaluate((node) =>
      node.setAttribute("data-density", "compact"),
    );
    const compact = (await save.boundingBox())!.height;
    expect(compact).toBeLessThan(normal);
    expect(compact).toBeGreaterThanOrEqual(24);
  });
}

test("a custom button colour keeps its hue on hover, and the brand colours the rest", async ({
  page,
}) => {
  await openStory(page, "foundations-brands--comparison", {
    globals: "theme:light",
  });
  const hovered = async (name: string, custom?: string) => {
    const save = page
      .getByRole("region", { name, exact: true })
      .getByRole("button", { name: "Save example", exact: true });
    await save.evaluate((node, value) => {
      node.style.transition = "none";
      if (value) node.style.setProperty("--uix-button-accent-bg", value);
    }, custom);
    await save.hover();
    return save.evaluate((node) => getComputedStyle(node).backgroundColor);
  };
  const slate = await hovered("Consulting");
  expect(slate).toBe("rgb(75, 88, 112)");
  expect(await hovered("Coaching")).not.toBe(slate);
  const custom = await hovered("Consulting", "rgb(0, 128, 0)");
  const [red, green, blue] = custom.match(/[\d.]+/g)!.map(Number);
  expect(green, custom).toBeGreaterThan(red!);
  expect(green, custom).toBeGreaterThan(blue!);
});
