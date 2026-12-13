import { sources } from "virtual:labs-guidance";
import {
  AnchorMdx,
  useOf,
  Title,
  Subtitle,
  Primary,
  ArgTypes,
  Stories,
} from "@storybook/addon-docs/blocks";
import type { Decorator, Preview } from "@storybook/react-vite";
import { withThemeByDataAttribute } from "@storybook/addon-themes";
import { useEffect } from "react";
import { DirectionProvider } from "@base-ui-components/react/direction-provider";
import { Usage } from "./Usage";
import { LabsDocs } from "./LabsDocs";
// Establish the layer order before PageSections imports any component CSS.
import "../src/styles.css";
import "@labs/brand/labs.css";
import "../src/styles/brands/coaching.css";
import "../src/styles/brands/modern.css";
import "./preview.css";
import { PageSections } from "./PageSections";

/**
 * Set a root data attribute from a toolbar global.
 *
 * An effect, not a render-time mutation: in docs mode many stories
 * render onto one page, and assigning during render lets whichever
 * story rendered last win. Cleanup also removes the attribute, so
 * switching back to the default leaves no stale state behind.
 */
function withRootAttribute(attribute: string, globalKey: string): Decorator {
  return (Story, context) => {
    const value = context.globals[globalKey] as string | undefined;
    useEffect(() => {
      if (context.viewMode === "docs") return;
      const root = document.documentElement;
      if (!value || value === "default") {
        root.removeAttribute(attribute);
        return;
      }
      root.setAttribute(attribute, value);
      return () => root.removeAttribute(attribute);
    }, [value, context.viewMode]);
    return <Story />;
  };
}

function ComponentProps() {
  const { preparedMeta } = useOf("meta", ["meta"]);
  if (
    preparedMeta.title.startsWith("Patterns/Website/") ||
    preparedMeta.id === "examples-main-page"
  )
    return null;
  return (
    <details className="labs-props">
      <summary>Props and slots</summary>
      <ArgTypes />
    </details>
  );
}

function InContext() {
  const { preparedMeta } = useOf("meta", ["meta"]);
  const component = preparedMeta.id.replace(/^components-/, "");
  if (component === "examples-main-page") return <PageSections />;
  const studio = [
    "segmentedcontrol",
    "select",
    "checkbox",
    "button",
    "cluster",
    "stack",
  ].includes(component);
  if (!studio && !["panel", "card", "badge"].includes(component)) return null;
  return (
    <p>
      <AnchorMdx
        target="_self"
        href={
          studio
            ? "?path=/docs/guides-coffee-studio--docs"
            : "?path=/docs/guides-composition--docs"
        }
      >
        {studio
          ? "Explore the coffee studio and its source"
          : "Compare the coffee workshop layouts"}
      </AnchorMdx>
    </p>
  );
}

const preview: Preview = {
  parameters: {
    layout: "padded",
    docs: {
      container: LabsDocs,
      toc: {
        headingSelector: "h2:not(.sb-unstyled *), h3:not(.sb-unstyled *)",
      },
      codePanel: true,
      source: {
        language: "tsx",
        transform: (code: string, context: { id: string }) =>
          sources[context.id] ??
          code.replace(
            /on(\w+)Change=\{function \w+\(\)\{\}\}/g,
            "on$1Change={set$1}",
          ),
      },
      stories: {
        filter: (story: { tags: string[] }) =>
          story.tags.includes("dev") && !story.tags.includes("standalone"),
      },
      page: () => (
        <>
          <Title />
          <Subtitle />
          <Primary />
          <InContext />
          <ComponentProps />
          <Usage />
          <Stories includePrimary={false} />
        </>
      ),
    },
    controls: { exclude: /^on[A-Z]/ },
    actions: { argTypesRegex: "^on[A-Z].*" },
    /**
     * Explicit navigation order. Without it Storybook falls back to the
     * order files happen to be discovered in, so the sidebar reorders
     * itself whenever a file is added or renamed — the reader's map of
     * the system changes for reasons that have nothing to do with the
     * system. Read top to bottom: what it is, what it is made of, what
     * it offers, how the pieces go together.
     */
    options: {
      storySort: {
        order: [
          "Introduction",
          "Guides",
          [
            "Coffee studio",
            "Composition",
            "Accessibility",
            "Keyboard",
            "Theming",
            "Deprecation",
            "Contributing",
          ],
          "Components",
          [
            "Essentials",
            "Actions",
            "Forms",
            "Layout",
            "Navigation",
            "Feedback",
            "Overlays",
            "Data display",
          ],
          "Patterns",
          "Examples",
          "Foundations",
          [
            "Tokens",
            ["Overview", "Primitive", "Semantic", "Component", "Slots"],
            "Brands",
            "Logo",
            "Typography",
            "Colour",
            "Writing",
            "Focus",
          ],
        ],
      },
    },
    /**
     * A violation fails the story rather than merely reporting it. The
     * test runner asserts the same rules headless in CI, so this is a
     * gate and not a panel someone has to remember to read.
     */
    a11y: {
      test: "error",
      options: { rules: { "label-content-name-mismatch": { enabled: true } } },
    },
    /**
     * Three widths, named for the decision rather than a device: the
     * point is where the layout has to change, not which phone.
     */
    viewport: {
      options: {
        narrow: {
          name: "Narrow (390)",
          styles: { width: "390px", height: "780px" },
        },
        medium: {
          name: "Medium (768)",
          styles: { width: "768px", height: "900px" },
        },
        wide: {
          name: "Wide (1280)",
          styles: { width: "1280px", height: "900px" },
        },
      },
    },
    /**
     * Snapshot every story in both themes.
     *
     * Dark mode was unreachable for months and then, once reachable,
     * still had zero visual coverage: the contrast gate can prove a
     * pairing is legible, but only a picture catches a component that
     * forgot to remap. Modes drive the same globals the toolbar does,
     * so what Chromatic captures is what a reader sees.
     *
     * Cost is deliberate: this doubles snapshots per changed story, and
     * TurboSnap keeps that to the stories a commit actually touches.
     * Brand coverage is not global for the same reason — it is set on
     * the Brands story, where a brand difference is the subject.
     */
    chromatic: {
      /**
       * Snapshotting is opt-in.
       *
       * Measured, not assumed: a full build captured 240 snapshots while
       * the projection said 114. The gap is Storybook's autodocs pages,
       * which Chromatic photographs like any other entry — 44 of them,
       * each one the same components in a documentation shell.
       *
       * There is no documented way to keep a docs page and skip its
       * snapshot, but story parameters override the project default. So
       * the default is off, and each component turns exactly one story
       * back on with `disableSnapshot: false`. Every snapshot is then a
       * visible line someone chose, and the budget gate refuses a
       * component that turned none on.
       */
      disableSnapshot: true,
      modes: {
        light: { theme: "light" },
        dark: { theme: "dark" },
      },
    },
  },
  globalTypes: {
    brand: {
      name: "Brand",
      description: "Semantic-layer brand override",
      toolbar: {
        icon: "paintbrush",
        items: [
          { value: "consulting", title: "Consulting" },
          { value: "coaching", title: "Coaching" },
          { value: "modern", title: "Modern" },
        ],
        dynamicTitle: true,
      },
    },
    direction: {
      name: "Direction",
      description: "Writing direction; the layout must mirror, not shift",
      toolbar: {
        icon: "transfer",
        items: [
          { value: "ltr", title: "LTR" },
          { value: "rtl", title: "RTL" },
        ],
        dynamicTitle: true,
      },
    },
    density: {
      name: "Density",
      description: "Spacing multiplier",
      toolbar: {
        icon: "contrast",
        items: [
          { value: "default", title: "Default", icon: "expand" },
          { value: "compact", title: "Compact", icon: "collapse" },
          { value: "comfortable", title: "Comfortable", icon: "grow" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    brand: "consulting",
    density: "default",
    direction: "ltr",
    /*
     * The theme the story suite starts in.
     *
     * The old test runner visited each story once with the default
     * globals, so every accessibility check only ever saw the light
     * theme. Dark shipped for months with a black-on-dark select, a
     * tooltip trigger on the browser's grey button face, and a nested
     * brand that kept its light accent under a dark root. None of the
     * three was visible to a light-only run.
     *
     * So ui:test-storybook runs the suite twice and sets this the second
     * time. An env var rather than a second Vitest config: composing
     * setupFiles turns off the addon's own annotation provisioning, and
     * the run then fails inside the addon rather than telling you what
     * you broke.
     */
    theme: import.meta.env["VITE_LABS_THEME"] ?? "light",
  },
  decorators: [
    (Story) => {
      // Isolated page examples have a separate document and no toolbar.
      useEffect(() => {
        const parent =
          window.frameElement?.closest(".sbdocs-preview")?.ownerDocument
            .documentElement;
        if (!parent) return;
        const names = ["data-theme", "data-brand", "dir", "data-density"];
        const sync = () => {
          for (const name of names) {
            const value = parent.getAttribute(name);
            if (document.documentElement.getAttribute(name) === value) continue;
            if (value) document.documentElement.setAttribute(name, value);
            else document.documentElement.removeAttribute(name);
          }
        };
        const observer = new MutationObserver(sync);
        const options = { attributes: true, attributeFilter: names };
        observer.observe(parent, options);
        observer.observe(document.documentElement, options);
        sync();
        return () => observer.disconnect();
      }, []);
      return <Story />;
    },
    (Story, context) => (
      <DirectionProvider
        direction={context.globals["direction"] === "rtl" ? "rtl" : "ltr"}
      >
        <Story />
      </DirectionProvider>
    ),
    // Padding as a real container: Chromatic crops snapshots to the
    // component, and focus rings with outline-offset need the room.
    (Story, context) =>
      context.viewMode === "docs" ||
      context.parameters.layout === "fullscreen" ? (
        <Story />
      ) : (
        <div style={{ padding: "var(--uix-space-5)" }}>
          <Story />
        </div>
      ),
    withRootAttribute("data-density", "density"),
    // `dir` is a real attribute rather than a class, so logical properties
    // and the browser's own bidi handling do the work. A component that
    // used left/right instead of inline-start/end shows up immediately.
    withRootAttribute("dir", "direction"),
    withRootAttribute("data-brand", "brand"),
    /**
     * The theme switcher. This decorator is what registers the theme
     * list with the toolbar — declaring `parameters.themes.themesList`
     * does nothing, because that is the API of a different, deprecated
     * addon and this one reads its list from the decorator instead.
     */
    withThemeByDataAttribute({
      // "auto" is a real value, not a Storybook convenience: it sets
      // data-theme="auto", which sets color-scheme: light dark, which is
      // what every light-dark() in the token layer reads.
      themes: { light: "light", dark: "dark", auto: "auto" },
      defaultTheme: "light",
      attributeName: "data-theme",
    }),
  ],
};

export default preview;
