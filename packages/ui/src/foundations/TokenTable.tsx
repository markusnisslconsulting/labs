import { useState } from "react";
import type { TokenDescriptor } from "../tokens.registry";

function Preview({ token }: { token: TokenDescriptor }) {
  switch (token.type) {
    case "color":
      return (
        <span
          style={{
            width: "2.6rem",
            height: "2.6rem",
            borderRadius: "var(--uix-radius-inset)",
            border: "1px solid var(--uix-border-subtle)",
            background: token.value,
            display: "inline-block",
            flexShrink: 0,
            // The one place in the library that opts out of forced
            // colours. Everywhere else the user's high contrast theme
            // should win; here the swatch *is* the colour being
            // documented, and a page of identical squares documents
            // nothing.
            forcedColorAdjust: "none",
          }}
          aria-hidden
        />
      );
    case "radius":
      return (
        <span
          style={{
            width: "2.6rem",
            height: "2.6rem",
            border: "2px solid var(--uix-accent)",
            borderTopLeftRadius: token.value,
            borderTopRightRadius: token.value,
            display: "inline-block",
            flexShrink: 0,
          }}
          aria-hidden
        />
      );
    case "space":
      return (
        <span
          style={{
            display: "block",
            // Fill the preview column instead of a fixed 8rem: the column
            // is narrower, so the bar used to run under the next column.
            width: "100%",
            height: "0.9rem",
            background: "var(--uix-bg-subtle)",
            borderRadius: "var(--uix-radius-inset)",
            position: "relative",
          }}
          aria-hidden
        >
          <span
            style={{
              position: "absolute",
              inset: "0 auto 0 0",
              width: token.value,
              maxWidth: "100%",
              minWidth: "3px",
              background: "var(--uix-accent)",
              borderRadius: "inherit",
            }}
          />
        </span>
      );
    case "typography": {
      if (/^--uix-font-(?!size|weight)/.test(token.name)) {
        return (
          <span style={{ fontFamily: token.value, fontSize: "1.2rem" }}>
            Aa
          </span>
        );
      }
      if (token.name.includes("weight")) {
        // Strings, so an alias such as var(--uix-font-weight-bold) works.
        return <span style={{ fontWeight: token.value as "bold" }}>Aa</span>;
      }
      if (/line-height|leading/.test(token.name)) {
        return <span style={{ lineHeight: token.value }}>Aa Aa</span>;
      }
      if (token.name.includes("tracking")) {
        return <span style={{ letterSpacing: token.value }}>Aa Aa</span>;
      }
      return <span style={{ fontSize: token.value }}>Aa</span>;
    }
    case "elevation":
      return (
        <span
          style={{
            width: "3rem",
            height: "2rem",
            borderRadius: "var(--uix-radius-inset)",
            background: "var(--uix-bg-surface)",
            boxShadow: token.value,
            display: "inline-block",
          }}
          aria-hidden
        />
      );
    case "opacity":
      // Fläche statt Text: ein Opacity-Specimen aus Text verletzt die
      // Kontrast-Regel per Konstruktion.
      return (
        <span
          style={{
            display: "inline-block",
            width: "4rem",
            height: "1.4rem",
            borderRadius: "var(--uix-radius-inset)",
            background:
              "repeating-linear-gradient(45deg, var(--uix-bg-subtle) 0 6px, var(--uix-bg-surface) 6px 12px)",
            position: "relative",
          }}
          aria-hidden
        >
          <span
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "inherit",
              background: "var(--uix-accent)",
              opacity: Number(token.value),
            }}
          />
        </span>
      );
    default:
      return (
        <code style={{ fontVariantNumeric: "tabular-nums" }}>
          {token.value}
        </code>
      );
  }
}

/**
 * Token-Tabelle mit typgerechter Vorschau (Farbe = Swatch, Radius =
 * Form, Space = Balken, Typografie = Specimen, Elevation = Schatten).
 * Clicking the name copies it.
 */
export function TokenTable({ tokens }: { tokens: TokenDescriptor[] }) {
  const [message, setMessage] = useState("");
  async function copyName(name: string) {
    try {
      await navigator.clipboard.writeText(name);
      setMessage(`Copied ${name}`);
    } catch {
      setMessage(
        `Could not copy ${name}. Select the name and copy it manually.`,
      );
    }
  }

  return (
    <div className="sb-unstyled labs-tokens">
      <div role="status">{message}</div>
      {tokens.map((token) => (
        <div key={token.name} className="labs-token">
          <button
            type="button"
            aria-label={`Copy ${token.name}`}
            onClick={() => void copyName(token.name)}
            style={{
              background: "none",
              border: "none",
              padding: 0,
              font: "inherit",
              color: "var(--uix-text-primary)",
              textAlign: "start",
              cursor: "copy",
              fontFamily: "var(--uix-font-mono)",
              fontSize: "var(--uix-font-size-200)",
            }}
          >
            {token.name}
          </button>
          <Preview token={token} />
          <span
            style={{
              fontSize: "var(--uix-font-size-200)",
              color: "var(--uix-text-secondary)",
              minWidth: 0,
            }}
          >
            {token.description}
          </span>
          <code
            style={{
              fontSize: "var(--uix-font-size-100)",
              color: "var(--uix-text-secondary)",
              minWidth: 0,
              overflowWrap: "anywhere",
            }}
          >
            {token.value}
          </code>
        </div>
      ))}
    </div>
  );
}
