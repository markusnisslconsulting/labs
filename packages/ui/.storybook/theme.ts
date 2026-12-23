import { consulting } from "@markusnisslconsulting/brand";
import { create } from "storybook/theming";

export function labsTheme(theme: unknown, prefersDark = false) {
  const dark = theme === "dark" || (theme === "auto" && prefersDark);
  const { fonts, palette, labs } = consulting;
  const mode = dark ? "dark" : "light";
  const accent = dark ? palette.sky : palette.navy;
  // The public manager keeps a stable URL while each release owns its assets.
  const preview = (window as Window & { PREVIEW_URL?: string }).PREVIEW_URL;
  const assets = new URL(preview || ".", document.baseURI);
  return create({
    base: dark ? "dark" : "light",
    brandTitle: "Labs UI · Markus Nissl",
    brandUrl: "https://labs.markusnissl.com",
    brandImage: new URL(
      dark ? "./brand/white.webp" : "./brand/navy.webp",
      assets,
    ).href,
    fontBase: fonts.body,
    colorPrimary: accent,
    colorSecondary: accent,
    appBg: labs.page[mode],
    appContentBg: labs.surface[mode],
    appBorderColor: dark ? labs.subtle.dark : palette.rule,
    textColor: dark ? palette.paper : palette.navy,
    textMutedColor: dark ? palette.tint : palette.muted,
  });
}
