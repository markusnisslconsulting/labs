const fonts = {
  body: '"Atkinson Hyperlegible", "Segoe UI", Helvetica, Arial, sans-serif',
  display: '"Bricolage Grotesque", "Avenir Next", "Segoe UI", sans-serif',
} as const;

const palette = {
  paper: "#f5f6f8",
  field: "#e8eef6",
  navy: "#172b4d",
  muted: "#4b5870",
  rule: "#d5dbe6",
  sky: "#a8cef9",
  tint: "#dce8f8",
  seal: "#e5173f",
  sealInk: "#c41235",
} as const;

/** Brand identity and the existing Labs accessibility mapping. */
export const consulting = {
  fonts,
  palette,
  editorial: {
    measure: "78rem",
    interior: "68rem",
    reading: "44rem",
    gutter: "5vw",
    "intro-space": "clamp(1.75rem, 3.5vw, 3.5rem)",
    space: "clamp(2.25rem, 5vw, 4.5rem)",
    display: "clamp(2.5rem, 1.5rem + 3.5vw, 4.5rem)",
    heading: "clamp(1.75rem, 1.25rem + 1.7vw, 2.75rem)",
    subheading: "clamp(1.375rem, 1.2rem + .6vw, 1.75rem)",
    "card-inset": "clamp(1.15rem, 2vw, 1.75rem)",
    "card-title": "clamp(1.25rem, 1.65vw, 1.5rem)",
    lead: "clamp(1.125rem, 1.52vw, 1.375rem)",
    body: "1.125rem",
    "body-leading": "1.58",
    "lead-leading": "1.48",
    "display-leading": "1.04",
    "heading-leading": "1.12",
    "card-leading": "1.16",
    "display-weight": "550",
    "card-weight": "620",
    // Tighter than this, Bricolage letters touch at display sizes ("KI-B").
    "display-tracking": "-.022em",
    "card-tracking": "-.015em",
  },
  narrow: {
    "44rem": { body: "1.0625rem" },
    "36rem": { gutter: "4.5vw" },
    "24rem": {
      display: "max(2.125rem, 10.4vw)",
      heading: "max(1.625rem, 7.25vw)",
    },
  },
  labs: {
    page: { light: palette.paper, dark: "#101828" },
    surface: { light: "#ffffff", dark: "#1d2939" },
    subtle: { light: palette.field, dark: "#2c3a4f" },
    accent: { light: palette.navy, dark: palette.sky },
  },
  layout: {
    "accent-on-dark": palette.sky,
    "font-ui": "var(--uix-font-sans)",
    "radius-inset": "var(--uix-radius-s)",
    "radius-control": "var(--uix-radius-m)",
    "radius-surface": "var(--uix-radius-s)",
    "radius-container": "var(--uix-radius-s)",
    "weight-display": "var(--uix-font-weight-medium)",
    "leading-display": "var(--uix-line-height-tight)",
    "leading-body": "var(--uix-line-height-normal)",
    "tracking-display": "var(--uix-tracking-tight)",
    "elevation-raised":
      "0 1px 3px light-dark(rgba(16, 24, 40, 0.1), rgba(0, 0, 0, 0.5))",
    "elevation-overlay":
      "0 8px 20px light-dark(rgba(16, 24, 40, 0.12), rgba(0, 0, 0, 0.45))",
    "elevation-modal":
      "0 18px 45px light-dark(rgba(16, 24, 40, 0.2), rgba(0, 0, 0, 0.6))",
  },
  logo: { width: 600, height: 291, minimumHeight: 24 },
} as const;
