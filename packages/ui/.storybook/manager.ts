import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";

addons.setConfig({
  theme: create({
    base: "light",
    brandTitle: "Labs UI · Markus Nissl",
    brandUrl: "https://labs.markusnissl.com",
    colorPrimary: "#172b4d",
    colorSecondary: "#172b4d",
    appBg: "#f5f6f8",
    appContentBg: "#ffffff",
    appBorderColor: "#d5dbe6",
    textColor: "#172b4d",
    textMutedColor: "#4b5870",
  }),
});
