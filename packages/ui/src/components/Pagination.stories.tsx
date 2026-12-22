import { expect, userEvent } from "storybook/test";
import { NARROW_AND_RTL } from "../../.storybook/modes";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { LabsStrings } from "../i18n";
import { Pagination } from "./Pagination";

const meta = {
  id: "components-pagination",
  title: "Components/Navigation/Pagination",
  component: Pagination,
  tags: ["autodocs", "stable"],
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NinePages: Story = {
  /* Not photographed. SmallCounts carries every count in one frame,
     including this one, and the narrow and RTL modes moved with it —
     one photographed story per component is what the snapshot budget is
     built on. */
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  args: { pageCount: 9, defaultPage: 4 },
};

/** Interaction only: the current page moves, so it does not snapshot. */
export const MovingToTheNextPage: Story = {
  /* Interaction test, not an example: hidden from the sidebar by
     `!dev` so the catalogue lists states a reader can look at, and
     kept in the test run by the default `test` tag. */
  tags: ["!dev"],
  args: NinePages.args,
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvas }) => {
    await canvas.getByRole("button", { name: "Next page" }).click();
    await expect(canvas.getByLabelText("Page 5")).toHaveAttribute(
      "aria-current",
      "page",
    );
  },
};

export const FirstPage: Story = {
  /* Interaction test, not an example: hidden from the sidebar by
     `!dev` so the catalogue lists states a reader can look at, and
     kept in the test run by the default `test` tag. */
  tags: ["!dev"],
  args: { pageCount: 3 },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: "Previous page" }),
    ).toBeDisabled();
  },
};

/**
 * The same component under a different locale.
 *
 * Nothing about Pagination changed: the provider supplies the strings and
 * the component reads them. Partial on purpose — this locale translates
 * five keys and inherits the rest, so adding a key upstream cannot break
 * a consumer who translated the ones that existed.
 */
export const Localized: StoryObj = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <LabsStrings
      strings={{
        pagination: "Seitennummerierung",
        previousPage: "Vorherige Seite",
        nextPage: "Nächste Seite",
        page: (n) => `Seite ${n}`,
        pageOf: (page, total) => `Seite ${page} von ${total}`,
      }}
    >
      <Pagination pageCount={9} defaultPage={4} />
    </LabsStrings>
  ),
};

/**
 * Reachable and operable from the keyboard. Interaction only, so it does
 * not snapshot.
 */
export const KeyboardReachable: Story = {
  /* Interaction test, not an example: hidden from the sidebar by
     `!dev` so the catalogue lists states a reader can look at, and
     kept in the test run by the default `test` tag. */
  tags: ["!dev"],
  args: NinePages.args,
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvas }) => {
    await userEvent.tab();
    // The first stop is Previous, which is disabled on page 4? No — page 4
    // has a previous page, so it is the first reachable control.
    const first = canvas.getByRole("button", { name: "Previous page" });
    await expect(first).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByLabelText("Page 3")).toHaveAttribute(
      "aria-current",
      "page",
    );
  },
};

/**
 * The counts that used to break it.
 *
 * `pageCount={1}` rendered page 1 twice — two buttons with the same
 * accessible name, both carrying `aria-current="page"`, and two React
 * children with the same key. `pageCount={0}` rendered a button labelled
 * "Page 0". A single-page result set is not an edge case; it is what a
 * filter returns most afternoons.
 */
export const SmallCounts: StoryObj = {
  /* The one photographed story for this component. It carries the counts
     that used to be split across two baselines — the degenerate ones and
     a nine-page set — and the narrow and RTL modes, because a paginator
     is the control most likely to run out of room. */
  parameters: {
    chromatic: { disableSnapshot: false, modes: { ...NARROW_AND_RTL } },
  },
  render: () => (
    /* Not justifyItems: "start". Pagination declares container-type, so a
       shrink-to-fit parent collapses it — which is exactly what this
       story used to show, four times over, and what nobody read as a
       defect because the compact form it collapsed into is a real
       layout. */
    <div
      style={{ display: "grid", gap: "var(--uix-gap-xl)", maxWidth: "34rem" }}
    >
      {/* Each landmark is named distinctly. Four navigations called
          "Pagination" is axe's landmark-unique violation, and it is not a
          story artefact: a long table has a pagination above it and
          another below. */}
      <Pagination pageCount={0} label="No results" />
      <Pagination pageCount={1} label="One page" />
      <Pagination pageCount={2} label="Two pages" />
      <Pagination pageCount={3} defaultPage={2} label="Three pages" />
      <Pagination pageCount={9} defaultPage={4} label="Nine pages" />
    </div>
  ),
};

/**
 * The behaviour of SmallCounts, asserted. Hidden from the sidebar: the
 * frame after an assertion is the resting state again, so it would
 * show the reader a second copy of the example above.
 */
export const SmallCountsBehaviour: StoryObj = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvas }) => {
    // Exactly one page-1 button per pagination, and no page 0 anywhere.
    await expect(canvas.queryAllByLabelText("Page 0")).toHaveLength(0);
    await expect(canvas.queryAllByLabelText("Page 1")).toHaveLength(4);

    // pageCount 0 and pageCount 1 both clamp to one page, which is the
    // fix stating itself: a filter that matched nothing still renders a
    // usable control rather than "Page 0 of 0".
    await expect(canvas.queryAllByLabelText("Page 2")).toHaveLength(2);
    await expect(canvas.queryAllByLabelText("Page 3")).toHaveLength(1);

    // This used to assert `getAllByText("Page 1 of 1")` was visible. That
    // summary only renders in the compact form, and it was visible
    // because the story's parent collapsed every pagination to 40px:
    // container-type: inline-size means the width cannot come from the
    // contents, so a shrink-to-fit parent triggered the narrow layout
    // permanently. The assertion had been written against the defect, and
    // passed for exactly as long as the defect lasted.
    for (const summary of canvas.getAllByText(/Page \d+ of \d+/)) {
      await expect(summary).not.toBeVisible();
    }
  },
  render: () => (
    <div
      style={{ display: "grid", gap: "var(--uix-gap-xl)", maxWidth: "34rem" }}
    >
      <Pagination pageCount={0} label="No results" />
      <Pagination pageCount={1} label="One page" />
      <Pagination pageCount={2} label="Two pages" />
      <Pagination pageCount={3} defaultPage={2} label="Three pages" />
    </div>
  ),
};

/**
 * The behaviour of NinePages, asserted. Hidden from the sidebar: the
 * frame after an assertion is the resting state again, so it would
 * show the reader a second copy of the example above.
 */
export const NinePagesBehaviour: Story = {
  tags: ["!dev"],
  args: NinePages.args,
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvas }) => {
    // Assertion only: aria-current marks where you are. Clicking Next
    // here used to move the page while this story was still the
    // snapshotted one, so the baseline showed page 5 under a name and
    // args that both said page 4.
    //
    // getByLabelText, not getByRole: this story also renders in the
    // narrow mode, where the numbered buttons are display:none and so
    // absent from the accessibility tree that getByRole searches. The
    // label query reads the DOM, so the assertion holds at both widths.
    await expect(canvas.getByLabelText("Page 4")).toHaveAttribute(
      "aria-current",
      "page",
    );
    // What a narrow viewer gets instead of the numbers.
    await expect(canvas.getByText("Page 4 of 9")).toBeInTheDocument();
  },
};

/** A section can replace one label and keep the application's others. */
export const NestedStrings: StoryObj = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <LabsStrings
      strings={{
        nextPage: "Nächste Seite",
        pageOf: (page, total) => `Seite ${page} von ${total}`,
      }}
    >
      <LabsStrings strings={{ previousPage: "Zurück" }}>
        <Pagination pageCount={9} defaultPage={4} />
      </LabsStrings>
    </LabsStrings>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: "Nächste Seite" }),
    ).toBeInTheDocument();
    await expect(
      canvas.getByRole("button", { name: "Zurück" }),
    ).toBeInTheDocument();
    await expect(canvas.getByText("Seite 4 von 9")).toBeInTheDocument();
  },
};
