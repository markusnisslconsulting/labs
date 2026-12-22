import { storySources } from "./storySources.ts";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { publicModules } from "@labs/tools/vite-public-modules";
import { workbenchFacts } from "@labs/tools/vite-workbench-facts";
import remarkGfm from "remark-gfm";
import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  stories: [
    "../src/Introduction.mdx",
    "../src/guides/*.mdx",
    "../src/foundations/*.mdx",
    "../src/**/*.stories.@(ts|tsx)",
  ],
  addons: [
    "@storybook/addon-vitest",
    "storybook-addon-tag-badges",
    {
      // MDX tables require GFM.
      name: "@storybook/addon-docs",
      options: {
        mdxPluginOptions: {
          mdxCompileOptions: { remarkPlugins: [remarkGfm] },
        },
      },
    },
    "@storybook/addon-a11y",
    "@storybook/addon-themes",
  ],
  viteFinal(config) {
    config.build ??= {};
    config.build.cssMinify = "esbuild";
    config.optimizeDeps ??= {};
    config.optimizeDeps.include ??= [];
    config.optimizeDeps.include.push(
      "@base-ui/react/direction-provider",
      "storybook/internal/core-events",
    );
    config.plugins ??= [];
    config.plugins.push(
      {
        name: "labs-component-guidance",
        resolveId(id) {
          if (id === "virtual:labs-guidance") return "\0" + id;
        },
        load(id) {
          if (id !== "\0virtual:labs-guidance") return;
          // Compound components often have their public docs on the props type.
          const dir = new URL("../src/components/", import.meta.url);
          const descriptions: Record<string, string> = {};
          for (const file of readdirSync(dir).filter(
            (name) => name.endsWith(".tsx") && !name.endsWith(".stories.tsx"),
          )) {
            const path = fileURLToPath(new URL(file, dir));
            this.addWatchFile(path);
            const comment = readFileSync(path, "utf8").match(
              /\*\*Use it for\*\*[\s\S]*?(?=\*\/)/,
            )?.[0];
            if (comment)
              descriptions["components-" + file.slice(0, -4).toLowerCase()] =
                comment.replace(/^ +\* ?/gm, "").trim();
          }
          const sources = storySources(
            fileURLToPath(new URL("..", import.meta.url)),
            (path) => this.addWatchFile(path),
          );
          return (
            "export const sources = " +
            JSON.stringify(sources) +
            "; export default " +
            JSON.stringify(descriptions)
          );
        },
      },
      publicModules(fileURLToPath(new URL("../../..", import.meta.url))),
      workbenchFacts(fileURLToPath(new URL("../../..", import.meta.url))),
    );
    return config;
  },
  managerHead: (head) => {
    const fonts = readFileSync(
      new URL("../../brand/src/fonts.css", import.meta.url),
      "utf8",
    );
    return head + `<style>${fonts}</style>`;
  },
  staticDirs: [
    { from: "../../brand/src/fonts", to: "/fonts" },
    "./public",
    { from: "../../brand/src/logos", to: "/brand" },
    { from: "../../brand/src/licenses", to: "/font-licenses" },
  ],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  features: {
    // With docgen on the server, code snippets do not follow the controls.
    docgenServer: false,
    componentsManifest: false,
    sidebarOnboardingChecklist: false,
    menuOnboardingChecklist: false,
  },
  core: {
    disableTelemetry: true,
    disableWhatsNewNotifications: true,
  },
  // Without an order the sidebar follows the order in which files are found.
  storySorts: [
    {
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
  ],
};

export default config;
